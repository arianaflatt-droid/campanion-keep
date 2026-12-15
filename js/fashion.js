/* ---------- 👗 Duck Fashion Studio (Planet JP, Nov 30, Ms. Ariana) ----------
   Dress-maker style: pick a model (green alien duck or classic white duck), pick pieces (68: tops, bottoms, dresses,
   coats, shoes, hats, face, neck, bag, back), color EACH SECTION of a piece (sleeves, collar, skirt, waistband, band, sole…)
   with 25 colors and 6 patterns, choose tucked in or over, then drag trims anywhere (resize / turn / remove). Everything free.
   Pictures: assets/fashion/<piece>-<model>.webp (worn, white, half size, cropped) + <piece>-<model>-s.png (section map:
   0 / 100 / 200) + manifest.json (crop spots). The fabric is wrapped around the round body and bent along the folds.
   👑 Weekly contest: everyone designs to the SAME theme (THEMES, one per school week; the console can change it).
   Students enter their look, then vote on 2 pairs a day with the names hidden ("Which one fits the theme best?").
   The winner WAITS for Ms. Ariana: she approves it in "Get ready: Morning + Afternoon mode", then it's on Announcements.
   Saved on the student: fs = { look, e: { wk, look }, vt: { wk, w: [winner ids] }, vd: { d, n } } (one save per action). */
import { esc } from "./game.js?v=20261214w";
import { azToday } from "./collect.js?v=20261214w";
import { mondayOf, addDays } from "./doors.js?v=20261214w";
import { planetCtx } from "./safari.js?v=20261214w";

const A = "assets/fashion/";
export const THEMES = [
  ["Cozy Snow Day", "Bundle up for the snow!"], ["Holiday Party Look", "Dress up for a holiday party."], ["Gingerbread Sweet", "Browns, candy colors and sprinkles of trims."],
  ["New Year's Sparkle", "Glitter, gold and crowns."], ["Rainbow Day", "Use as many colors as you can!"], ["Snowflake Royalty", "A snowflake princess or prince."], ["Pajama Day", "Your coziest PJs."],
  ["Hearts and Valentines", "Hearts everywhere!"], ["Superhero Duck", "Capes welcome!"], ["Your Favorite Color Head to Toe", "One color, the whole outfit."], ["Pink and Red Only", "Only pinks and reds."],
  ["Lucky Green", "Green, green, green!"], ["Rainy Day", "Rain boots, coats and puddle colors."], ["Spring Garden", "Flowers and flower crowns."], ["Opposites Day", "Two colors that clash on purpose."],
  ["Pastel Picnic", "Soft pastel colors."], ["Wild West", "Cowboy hats and boots."], ["Under the Sea", "Blues, shells and mermaids."], ["Space Explorer", "Planet JP colors!"],
  ["Fancy Fashion Show", "Top hats and gowns."], ["Sports Day", "Team colors!"], ["Beach Vacation", "Sun hats and sandals."], ["Dress Like Your Teacher", "Glasses, lanyards, cardigans…"],
  ["Summer Starts Now", "Your best look of the year."]];
const START = "2026-11-30";   // week 1 (Cozy Snow Day)
const COLORS = ["#F2334A", "#FF7A45", "#FFB627", "#FFE14D", "#B5E61D", "#3DBA4A", "#1FB8A6", "#4FC3F7", "#3B7BFF", "#2742A8", "#7E57C2", "#B06BFF", "#FF6FB5", "#FFB3D6",
  "#E8C4A0", "#A8693A", "#6B3E1E", "#111111", "#5B5B66", "#B9BCC6", "#FFFFFF", "#FFF4D6", "#C9A227", "#C0C0C8", "#00A3A3"];
const PATS = [["solid", "Plain"], ["dots", "Dots"], ["stripes", "Stripes"], ["plaid", "Plaid"], ["hearts", "Hearts"], ["stars", "Stars"]];
const CATS = [["top", "\u{1F455}", "Tops"], ["bottom", "\u{1F456}", "Bottoms"], ["dress", "\u{1F457}", "Dresses"], ["outer", "\u{1F9E5}", "Coats"], ["shoes", "\u{1F45F}", "Shoes"],
  ["hat", "\u{1F452}", "Hats"], ["face", "\u{1F576}️", "Face"], ["neck", "\u{1F9E3}", "Neck"], ["bag", "\u{1F45C}", "Bag"], ["back", "\u{1F9B8}", "Back"]];
export const NAMES = { tee: "T-Shirt", cufftee: "Cuffed Tee", polo: "Polo", tank: "Tank Top", buttonup: "Button-Up", vest: "Sweater Vest", blouse: "Blouse", sweater: "Cozy Sweater",
  hoodie: "Hoodie", ziphoodie: "Zip Hoodie", jersey: "Sports Jersey", pjtop: "Pajama Top", skirt: "Pleated Skirt", shorts: "Shorts", overalls: "Overalls", jeans: "Jeans", joggers: "Joggers",
  leggings: "Leggings", flares: "Bell-Bottoms", pjpants: "Pajama Pants", dress: "Party Dress", gown: "Ball Gown", sundress: "Sundress", tutu: "Tutu Dress", pinafore: "Pinafore",
  sweaterdress: "Sweater Dress", mermaid: "Mermaid Gown", tiered: "Ruffle Dress", wrapdress: "Sash Dress", jacket: "Jean Jacket", puffer: "Puffy Coat", cardigan: "Cardigan",
  raincoat: "Raincoat", boots: "Boots", sneakers: "Sneakers", rainboots: "Rain Boots", flats: "Ballet Flats", sandals: "Sandals", hightops: "High-Tops", slippers: "Fuzzy Slippers",
  sunhat: "Sun Hat", crown: "Crown", beanie: "Beanie", cap: "Baseball Cap", headband: "Bow Headband", flowercrown: "Flower Crown", bunnyears: "Bunny Ears", beret: "Beret",
  bucket: "Bucket Hat", cowboy: "Cowboy Hat", tophat: "Top Hat", partyhat: "Party Hat", nightcap: "Nightcap", earmuffs: "Earmuffs", antennae: "Antennae", sweatband: "Sweatband",
  glasses: "Glasses", sunglasses: "Sunglasses", heromask: "Hero Mask", scarf: "Scarf", bandana: "Bandana", necklace: "Pearl Necklace", lei: "Flower Lei", bowtie: "Bow Tie",
  lanyard: "Lanyard", bag: "Purse", cape: "Cape", umbrella: "Umbrella" };
const TRIMS = ["bow-big", "bow-small", "btn-heart", "btn-pearl", "btn-round", "btn-star", "flower", "patch-heart", "patch-square", "rose", "sequin", "stud"];
const NOTINT = { crown: 1 };

/* ---------- the pictures + drawing a look ---------- */
let MAN = null, manP = null;
const man = () => manP || (manP = fetch(A + "manifest.json").then(r => r.json()).then(m => (MAN = m)));
const imgs = {};
const img = s => imgs[s] || (imgs[s] = new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = s; }));
const hex = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
function patColor(f, u, v) {
  const P = hex(f.a || "#ffffff"), B = hex(f.b || "#ffffff"), m = (x, s) => ((x % s) + s) % s;
  if (f.t === "dots") { const s = 19, x = m(u, s) - s / 2, y = m(v + (Math.floor(u / s) % 2) * s / 2, s) - s / 2; return x * x + y * y < 20 ? B : P; }
  if (f.t === "stripes") return Math.floor(u / 13) % 2 ? B : P;
  if (f.t === "plaid") { const k = (m(u, 30) < 8 ? 0.35 : 0) + (m(v, 30) < 8 ? 0.35 : 0); return P.map((c, i) => c + (B[i] - c) * k); }
  if (f.t === "hearts") { const s = 26, x = m(u, s) / s * 2 - 1, y = m(v, s) / s * 2 - 1, X = x * 2.6, Y = -y * 2.6 + 0.35; return Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y < 0 ? B : P; }
  if (f.t === "stars") { const s = 28, x = m(u, s) - s / 2, y = m(v, s) - s / 2, a = Math.atan2(y, x), r = Math.hypot(x, y), R = 7 * (0.55 + 0.45 * Math.cos(5 * a)); return r < R ? B : P; }
  return P;
}
// one piece: its fold shading × the fabric of each section, wrapped around the round body
async function drawPiece(ctx, k, b, secs, noAnkle) {
  const M = MAN.p[k]; if (!M || !M[b]) return;
  const [im, sm] = await Promise.all([img(A + k + "-" + b + ".webp"), img(A + k + "-" + b + "-s.png")]); if (!im) return;
  const [ox, oy] = M[b], w = im.width, h = im.height;
  if (NOTINT[k] || (!secs && !noAnkle)) { ctx.drawImage(im, ox, oy); return; }
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.drawImage(im, 0, 0);
  const d = x.getImageData(0, 0, w, h), p = d.data; let S = null;
  if (sm) { const c2 = document.createElement("canvas"); c2.width = w; c2.height = h; const x2 = c2.getContext("2d"); x2.drawImage(sm, 0, 0); S = x2.getImageData(0, 0, w, h).data; }
  for (let yy = 0; yy < h; yy++) {
    let a0 = -1, a1 = -1; for (let xx = 0; xx < w; xx++) if (p[(yy * w + xx) * 4 + 3] > 40) { if (a0 < 0) a0 = xx; a1 = xx; }
    if (a0 < 0) continue; const cx = (a0 + a1) / 2, R = Math.max(20, (a1 - a0) / 2 * 1.08);
    for (let xx = a0; xx <= a1; xx++) {
      const i = (yy * w + xx) * 4; if (p[i + 3] < 5) continue;
      const r = p[i], g = p[i + 1], bl = p[i + 2], mx = Math.max(r, g, bl), mn = Math.min(r, g, bl);
      if (noAnkle && r > g + 25 && r > 150 && bl < 120) { p[i + 3] = 0; continue; }   // pants on: the orange ankle is under the pant leg
      if (mx < 150 || (mx - mn) / (mx + 1) > 0.22) continue;   // keep colored bits (orange ankles, dark lenses)
      const si = S ? Math.round(S[i] / 100) : 0, f = secs && (secs[si] || secs[0]); if (!f) continue;
      const s = Math.max(-0.999, Math.min(0.999, (xx - cx) / R)), u = cx + R * Math.asin(s) * 0.92 + ox, v = yy + oy;
      const col = patColor(f, u, v), sh = Math.min(1.08, ((r + g + bl) / 3) / 235);
      p[i] = Math.min(255, col[0] * sh); p[i + 1] = Math.min(255, col[1] * sh); p[i + 2] = Math.min(255, col[2] * sh);
    }
  }
  x.putImageData(d, 0, 0); ctx.drawImage(c, ox, oy);
}

const masks = {};
async function maskOf(src) { if (masks[src]) return masks[src]; const im = await img(src); if (!im) return null;
  const c = document.createElement("canvas"); c.width = MAN.w; c.height = MAN.h; const x = c.getContext("2d"); x.drawImage(im, 0, 0, c.width, c.height);
  const gray = src.endsWith(".png"), d = x.getImageData(0, 0, c.width, c.height).data, m = new Uint8Array(c.width * c.height); for (let i = 0; i < m.length; i++) m[i] = (gray ? d[i * 4] : d[i * 4 + 3]) > 90 ? 1 : 0; return (masks[src] = m); }
async function tidy(L, coat, b, o) {
  o = o || {}; const SIDE = o.wide ? 90 : 40;
  const W = L.width, H = L.height, x = L.getContext("2d"), d = x.getImageData(0, 0, W, H), p = d.data;
  const base = await maskOf(A + "base-" + b + ".webp"), wing = await maskOf(A + "wings-" + b + ".png"); if (!base) return;
  const body = i => base[i] && !(wing && wing[i]);
  // 1) coat on: under-clothes inside the wing area only show where the coat is (no sleeves poking out of the coat)
  if (coat && wing) { const cd = coat.getContext("2d").getImageData(0, 0, W, H).data;
    for (let i = 0; i < W * H; i++) if (p[i * 4 + 3] && cd[i * 4 + 3] < 60) { let near = 0; for (const o of [-6, 6, -6 * W, 6 * W]) { const j = i + o; if (j >= 0 && j < W * H && wing[j]) near = 1; } if (wing[i] || near && !body(i)) p[i * 4 + 3] = 0; } }
  // 2) fur peeking at the sides: stretch the clothes' edge out to the body edge (only on solid rows of fabric, not straps)
  const fill = (i, j) => { p[i * 4] = p[j * 4]; p[i * 4 + 1] = p[j * 4 + 1]; p[i * 4 + 2] = p[j * 4 + 2]; p[i * 4 + 3] = 255; };
  let gy0 = -1, gy1 = -1; for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx += 3) if (p[(y * W + xx) * 4 + 3] > 140) { if (gy0 < 0) gy0 = y; gy1 = y; break; }
  for (let y = 0; y < H; y++) {
    let c0 = -1, c1 = -1, b0 = -1, b1 = -1, n = 0; const r = y * W;
    for (let xx = 0; xx < W; xx++) { if (p[(r + xx) * 4 + 3] > 140) { if (c0 < 0) c0 = xx; c1 = xx; n++; } if (body(r + xx)) { if (b0 < 0) b0 = xx; b1 = xx; } }
    if (c0 < 0 || b0 < 0 || n < (c1 - c0 + 1) * 0.92) continue;   // straps / two separate legs: leave alone
    if (wing) { let w = 0; for (let xx = 0; xx < W; xx += 2) if (wing[r + xx]) { w = 1; break; } if (w) continue; }   // only the hips, below the wings
    const s0 = Math.min(c1, c0 + 3), s1 = Math.max(c0, c1 - 3);
    if (c0 > b0 && c0 - b0 <= SIDE) for (let xx = b0; xx < c0; xx++) if (body(r + xx)) fill(r + xx, r + s0);
    if (b1 > c1 && b1 - c1 <= SIDE) for (let xx = c1 + 1; xx <= b1; xx++) if (body(r + xx)) fill(r + xx, r + s1);
  }
  // pants: close the gap between the two legs (the lower half only, where the duck's bottom showed through)
  if (o.inner && gy0 >= 0) for (let y = Math.round(gy0 + (gy1 - gy0) * 0.3); y <= gy1; y++) { const r = y * W; let last = -1;
    for (let xx = 0; xx < W; xx++) { if (p[(r + xx) * 4 + 3] > 140) { if (last >= 0 && xx - last > 1 && xx - last <= 150) { let ok = 1; for (let k = last + 1; k < xx; k++) if (!body(r + k)) { ok = 0; break; } if (ok) for (let k = last + 1; k < xx; k++) { if (o.erase) { const R = o.base ? o.base[(r + k) * 4] : 0, G = o.base ? o.base[(r + k) * 4 + 1] : 0; if (!(R > G + 18 && R > 150)) o.erase[r + k] = 1; } else fill(r + k, r + Math.max(0, last - 2)); } } last = xx; } } }
  // pants: the duck's bottom just under the hem, between the two legs, gets covered too
  if (o.inner && gy0 >= 0 && o.base) { const bp = o.base; let g0 = W, g1 = -1;
    for (let xx = 0; xx < W; xx++) for (let y = gy0; y <= gy1; y += 4) if (p[(y * W + xx) * 4 + 3] > 140) { g0 = Math.min(g0, xx); g1 = Math.max(g1, xx); break; }
    // Dec 2 (Ms. Ariana): white fur still showed under the hem beside the legs, so this now runs the whole width of the bottoms
    const m0 = g0, m1 = g1;
    for (let xx = m0; xx <= m1; xx++) { let yb = -1; for (let y = gy1; y >= gy0; y--) if (p[(y * W + xx) * 4 + 3] > 140) { yb = y; break; } if (yb < 0) continue;
      const src = Math.max(gy0, yb - 4) * W + xx;
      for (let y = yb + 1; y < Math.min(H, yb + 40); y++) { const i = y * W + xx, R = bp[i * 4], G = bp[i * 4 + 1]; if (bp[i * 4 + 3] < 90 || (R > G + 18 && R > 150)) break; if (o.erase) o.erase[i] = 1; else fill(i, src); } } }   // stop at the orange legs (and their soft edge)
  // 3) small up-and-down gaps (between a top's hem and the waistband)
  for (let xx = 0; xx < W; xx++) { let last = -1;
    for (let y = 0; y < H; y++) { const i = y * W + xx; if (p[i * 4 + 3] > 140) { if (last >= 0 && y - last > 1 && y - last <= 10) { let ok = 1; for (let k = last + 1; k < y; k++) if (!body(k * W + xx)) { ok = 0; break; } if (ok) for (let k = last + 1; k < y; k++) fill(k * W + xx, last * W + xx); } last = y; } } }
  x.putImageData(d, 0, 0);
}
const OVER_SHOES = { skirt: 1, shorts: 1, overalls: 1, flares: 1, pjpants: 1 };   // bell-bottoms and pajama pants hang over the shoes too
const TALL_SHOES = { rainboots: 1, hightops: 1 };   // only tall boots get the pants tucked in; low shoes just sit in front of the pant legs
function tuck(L, SH, bp) {
  const W = L.width, H = L.height, sd = SH.getContext("2d").getImageData(0, 0, W, H).data, x = L.getContext("2d"), d = x.getImageData(0, 0, W, H), p = d.data;
  const col = new Int32Array(W).fill(-1);   // the top edge of the shoe in each column
  for (let xx = 0; xx < W; xx++) for (let y = 0; y < H; y++) if (sd[(y * W + xx) * 4 + 3] > 128) { col[xx] = y; break; }
  const blobs = []; let cur = null;   // one per shoe: its left/right edge and its top
  for (let xx = 0; xx < W; xx++) { if (col[xx] >= 0) { if (!cur || xx - cur.x1 > 6) blobs.push(cur = { x0: xx, x1: xx, y0: col[xx] }); else { cur.x1 = xx; cur.y0 = Math.min(cur.y0, col[xx]); } } }
  blobs.forEach(B => { const y0 = B.y0, a = Math.max(0, B.x0 - 90), z = Math.min(W - 1, B.x1 + 90);
    for (let y = y0; y < H; y++) for (let xx = a; xx <= z; xx++) { const i = y * W + xx; if (!p[i * 4 + 3] || sd[i * 4 + 3] >= 128) continue;
      // keep the pants inside the duck's own outline (they cover its bottom and legs); cut only what hangs off the duck around the shoes
      if (!bp || !bp[i]) p[i * 4 + 3] = 0; } });
  x.putImageData(d, 0, 0);
}
// look = { m: "model" | "white", it: { slot: { p, s: [fabric, fabric, fabric] } }, tuck: 1|0, tr: [{ t, x, y, z, r }] } (x, y in % of the picture)
export const TOPPAD = 120;   // Nov 30: room above the head (the umbrella's canopy)
export async function drawLook(out, look) {
  await man(); look = look || {}; const b = look.m === "white" ? "white" : "model", it = look.it || {};
  const cv = document.createElement("canvas"); cv.width = MAN.w; cv.height = MAN.h; const ctx = cv.getContext("2d");
  const fin = out; out = document.createElement("canvas"); out.width = MAN.w; out.height = MAN.h + TOPPAD; const octx = out.getContext("2d");   // drawn off-screen, shown all at once (no blank flash)
  const P = s => it[s] && it[s].p ? drawPiece(ctx, it[s].p, b, it[s].s) : null;
  if (it.back && it.back.p !== "umbrella") await P("back");
  const base = await img(A + "base-" + b + ".webp");
  if (it.shoes && it.shoes.p) {   // shoes take the place of the feet
    const fm = await img(A + "feet-" + b + ".png"), c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; const x = c.getContext("2d");
    x.drawImage(base, 0, 0); if (fm) { x.globalCompositeOperation = "destination-out"; const m2 = document.createElement("canvas"); m2.width = c.width; m2.height = c.height; const mx = m2.getContext("2d");
      mx.drawImage(fm, 0, 0, c.width, c.height); const md = mx.getImageData(0, 0, c.width, c.height); for (let i = 0; i < md.data.length; i += 4) { md.data[i + 3] = md.data[i]; } mx.putImageData(md, 0, 0); x.drawImage(m2, 0, 0); }
    ctx.drawImage(c, 0, 0);
  } else ctx.drawImage(base, 0, 0);
  // 👗 Dec 2 (Ms. Ariana): skirts, shorts and overalls (and dresses) go OVER the shoes, even tall boots; long pants are tucked into them
  const pantsOn = !(it.dress && it.dress.p) && it.bottom && it.bottom.p && !OVER_SHOES[it.bottom.p]; if (!pantsOn) await P("shoes");
  // 🧵 Nov 30 (Ms. Ariana): the body clothes are drawn on their own layer first, then tidied: no duck fur peeking at the hips
  // between the clothes and the body edge, and nothing under a coat sticking out past the coat's sleeves
  const L = document.createElement("canvas"); L.width = cv.width; L.height = cv.height; const lx = L.getContext("2d"), Q = s => it[s] && it[s].p ? drawPiece(lx, it[s].p, b, it[s].s) : null;
  // the bottom (or dress) gets its own layer first: the gap between pant legs is closed and its sides reach the body edge
  const Lb = document.createElement("canvas"); Lb.width = L.width; Lb.height = L.height; const bot = it.dress && it.dress.p ? "dress" : it.bottom && it.bottom.p ? "bottom" : "";
  // ✂️ Dec 2: the duck's fluffy bottom just under the pant hem is erased (a clean hem), instead of being painted over in fabric
  if (bot) { const er = new Uint8Array(cv.width * cv.height); await drawPiece(Lb.getContext("2d"), it[bot].p, b, it[bot].s);
    await tidy(Lb, null, b, { inner: bot === "bottom", wide: 1, base: ctx.getImageData(0, 0, cv.width, cv.height).data, erase: er });
    const bd = ctx.getImageData(0, 0, cv.width, cv.height); let any = 0; for (let i = 0; i < er.length; i++) if (er[i]) { bd.data[i * 4 + 3] = 0; any = 1; } if (any) ctx.putImageData(bd, 0, 0); }
  if (bot === "dress" || look.tuck === 0) { lx.drawImage(Lb, 0, 0); await Q("top"); } else { await Q("top"); lx.drawImage(Lb, 0, 0); }
  let coat = null; if (it.outer && it.outer.p) { coat = document.createElement("canvas"); coat.width = L.width; coat.height = L.height; await drawPiece(coat.getContext("2d"), it.outer.p, b, it.outer.s); }
  await tidy(L, coat, b);
  // 👢 Dec 2 (Ms. Ariana): pants are tucked INTO the boots: shoes go over the pant legs, and any pant leg that is wider
  // (or longer) than the shoe below the shoe's top edge is cut off, so nothing shows around or under the boots
  let SH = null; if (pantsOn && it.shoes && it.shoes.p) { SH = document.createElement("canvas"); SH.width = L.width; SH.height = L.height; await drawPiece(SH.getContext("2d"), it.shoes.p, b, it.shoes.s, true); if (TALL_SHOES[it.shoes.p]) tuck(L, SH, await maskOf(A + "base-" + b + ".webp")); }
  ctx.drawImage(L, 0, 0); if (SH) ctx.drawImage(SH, 0, 0); if (coat) ctx.drawImage(coat, 0, 0);
  for (const s of ["neck", "bag", "face", "hat"]) await P(s);
  octx.drawImage(cv, 0, TOPPAD);
  if (it.back && it.back.p === "umbrella") { octx.save(); octx.translate(0, TOPPAD); await drawPiece(octx, it.back.p, b, it.back.s); octx.restore(); }   // Nov 30: held in the hand, over the head
  for (const t of look.tr || []) { const ti = await img(A + "trim-" + t.t + ".webp"); if (!ti) continue; const z = (t.z || 1) * 46;
    octx.save(); octx.translate(t.x / 100 * out.width, t.y / 100 * out.height); octx.rotate((t.r || 0) * Math.PI / 180);
    const c = document.createElement("canvas"); c.width = c.height = 120; const x = c.getContext("2d"); x.drawImage(ti, 0, 0, 120, 120);
    x.globalCompositeOperation = "multiply"; x.fillStyle = t.c || "#fff"; x.fillRect(0, 0, 120, 120); x.globalCompositeOperation = "destination-in"; x.drawImage(ti, 0, 0, 120, 120);
    octx.drawImage(c, -z / 2, -z / 2, z, z); octx.restore(); }
  fin.width = out.width; fin.height = out.height; fin.getContext("2d").drawImage(out, 0, 0); return fin;
}
// any <canvas data-fslook="…json…"> on the page gets drawn (pages are plain HTML strings)
let stageURL = ""; const painted = {};   // look JSON → its last picture, so a redrawn page shows it right away
export function fsPaint() {
  setTimeout(() => document.querySelectorAll("canvas[data-fslook]:not([data-done])").forEach(cv => { cv.dataset.done = "1"; const key = cv.dataset.fslook;
    const old = painted[key] || (cv.classList.contains("big") && painted.__stage); if (old) { cv.width = old.width; cv.height = old.height; cv.getContext("2d").drawImage(old, 0, 0); }
    try { drawLook(cv, JSON.parse(key)).then(() => { const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height; c.getContext("2d").drawImage(cv, 0, 0); painted[key] = c; if (cv.classList.contains("big")) { painted.__stage = c; try { stageURL = c.toDataURL("image/webp", 0.8); } catch (e) {} } }); } catch (e) {} }), 0);
}
const lookCv = (look, cls) => '<canvas class="fscv' + (cls ? " " + cls : "") + '" data-fslook="' + esc(JSON.stringify(look || {})) + '"></canvas>';

/* ---------- the weekly theme ---------- */
const wkOf = d => mondayOf(d || azToday());
const schoolWeek = (cls, wk) => [0, 1, 2, 3, 4].some(i => !((cls && cls.offDays) || {})[addDays(wk, i)]);
export function themeOf(cls, wk) {
  wk = wk || wkOf(); const o = cls && cls.fsTheme && cls.fsTheme[wk]; if (o === "off") return null;
  if (wk < START && !o) return null;   // the contest starts Nov 30
  if (!schoolWeek(cls, wk) && !o) return null;
  if (o) return { t: o, tip: "" };
  let n = 0; for (let w = START; w < wk; w = addDays(w, 7)) if (schoolWeek(cls, w)) n++;
  const T = THEMES[n % THEMES.length]; return { t: T[0], tip: T[1], n };
}
const fsOf = s => (s && s.fs) || {};
const entries = (students, wk) => (students || []).filter(s => !s.isTeacher && fsOf(s).e && fsOf(s).e.wk === wk);
export function tally(students, wk) {
  const n = {}; (students || []).forEach(s => { const v = fsOf(s).vt; if (v && v.wk === wk) (v.w || []).forEach(id => { n[id] = (n[id] || 0) + 1; }); });
  return entries(students, wk).map(s => ({ s, n: n[s.id] || 0 })).sort((a, b) => b.n - a.n || String(a.s.name).localeCompare(String(b.s.name)));
}
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function todaysPairs(st, students, wk) {
  const d = azToday(), E = entries(students, wk).filter(s => s.id !== st.id).map(s => ({ s, r: hash(st.id + d + s.id) })).sort((a, b) => a.r - b.r).map(x => x.s);
  const out = []; for (let i = 0; i + 1 < E.length && out.length < 2; i += 2) out.push([E[i], E[i + 1]]); return out;
}

/* ---------- the studio page (Planet JP zone) ---------- */
let D = null, ui = { cat: "top", slot: "top", sec: 0, fab: { t: "solid", a: "#F2334A", b: "#FFFFFF" }, view: "studio", trim: -1, msg: "" }, C = null;
const blank = () => ({ m: "model", it: {}, tuck: 1, tr: [] });
const rer = () => { const c = planetCtx(); if (c && c.rerender) c.rerender(); };
function save(data, msg) { const c = planetCtx(); ui.msg = msg || ""; if (c && !c.preview && c.patch) c.patch(data); rer(); }
export function fashionHTML(st, cls, students, open) {
  C = { st, cls, students, open }; if (!MAN) man().then(rer);
  if (!D) D = JSON.parse(JSON.stringify(fsOf(st).look || blank()));
  const T = themeOf(cls), wk = wkOf(), mine = fsOf(st).e && fsOf(st).e.wk === wk;
  let h = '<div class="card fscard"><div class="fshead"><img src="' + A + 'studio-building.webp" alt=""><div><h2>Duck Fashion Studio</h2><p class="lede">' +
    (T ? "This week’s theme: <b>" + esc(T.t) + "</b>" + (T.tip ? " · " + esc(T.tip) : "") : "No contest this week. Design anything you like!") + "</p></div>" +
    '<img class="fsdesigner" src="' + A + 'designer-duck.webp" alt=""></div>';
  h += '<div class="fstabs">' + [["studio", "\u{1F3A8} Design"], ["vote", "\u{1F5F3}️ Vote"], ["show", "\u{1F451} Winners"]].map(([k, l]) => '<button class="fstab' + (ui.view === k ? " on" : "") + '" data-fs="v:' + k + '">' + l + "</button>").join("") + "</div>";
  if (ui.msg) h += '<div class="fsmsg">' + esc(ui.msg) + "</div>";
  if (ui.view === "vote") h += studioVote(st, cls, students, wk, T, open);
  else if (ui.view === "show") h += showPage(cls, students) + dailyWinners(cls, students, wk);
  else h += studioPage(st, T, mine, open);
  fsPaint(); return h + "</div>";
}
function studioPage(st, T, mine, open) {
  const it = D.it, sl = it[ui.slot], secNames = sl && sl.p && MAN ? (MAN.sec[MAN.p[sl.p].c] || [NAMES[sl.p] || "Color"]) : ["Color"];
  let h = '<div class="fsgrid"><div class="fsstage"><div class="fsduck" id="fsDuck"' + (stageURL ? ' style="background:url(' + stageURL + ') center/100% 100% no-repeat, radial-gradient(circle at 50% 40%,#fff,#FBE3F1)"' : "") + '>' + lookCv(Object.assign({}, D, { tr: [] }), "big") +   // trims are the draggable pictures on top here (not also drawn into the duck, which showed them twice)
    (D.tr || []).map((t, i) => { const u = "url(" + A + "trim-" + t.t + ".webp)";   // the trim's color shows through its own shading (mask + multiply)
      return '<div class="fstrim' + (ui.trim === i ? " on" : "") + '" data-fstrim="' + i + '" style="left:' + t.x + "%;top:" + t.y + "%;width:" + (t.z || 1) * 8.5 + "%;transform:translate(-50%,-50%) rotate(" + (t.r || 0) + "deg);background:" + (t.c || "#fff") + ";-webkit-mask-image:" + u + ";mask-image:" + u + '"><img src="' + A + "trim-" + t.t + '.webp" alt="" draggable="false"></div>'; }).join("") + "</div>" +
    '<div class="fsrow">' + ["model", "white"].map(m => '<button class="btn small' + (D.m === m ? " gold" : " ghost") + '" data-fs="m:' + m + '">' + (m === "model" ? "\u{1F47D} Alien duck" : "\u{1F986} White duck") + "</button>").join("") +
    '<button class="btn small ghost" data-fs="tuck">' + (D.tuck === 0 ? "⬇️ Top over" : "⬆️ Top tucked in") + "</button></div>" +
    (ui.trim >= 0 && D.tr[ui.trim] ? '<div class="fsrow">✨ Trim: <button class="btn small ghost" data-fs="tz:1">➕ Bigger</button><button class="btn small ghost" data-fs="tz:-1">➖ Smaller</button><button class="btn small ghost" data-fs="tr:1">↻ Turn</button><button class="btn small ghost" data-fs="tdel">\u{1F5D1}️ Remove</button></div><div class="fssw small">' + COLORS.map(c => '<button style="background:' + c + '" class="' + (D.tr[ui.trim].c === c ? "on" : "") + '" data-fs="tc:' + c + '" aria-label="trim color"></button>').join("") + "</div>" : "") +
    '<div class="fsrow">' + (open ? '<button class="btn gold" data-fs="save">\u{1F4BE} Save my look</button>' + '<button class="btn" data-fs="gal">\u{1F5BC}\uFE0F Put it in my Star Gallery</button>' + (T ? '<button class="btn gold" data-fs="enter">\u{1F451} ' + (mine ? "Update my contest entry" : "Enter the contest") + "</button>" : "") : '<span class="small muted">Planet JP is closed. You can still try things on!</span>') +
    '<button class="btn small ghost" data-fs="reset">Start over</button></div></div>';
  // the wardrobe
  h += '<div class="fspanel"><div class="fscats">' + CATS.map(([k, e, n]) => '<button class="fscat' + (ui.cat === k ? " on" : "") + '" data-fs="c:' + k + '">' + e + "<small>" + n + "</small></button>").join("") + "</div>" +
    '<div class="fspieces"><button class="fspc' + (!(it[ui.cat] && it[ui.cat].p) ? " on" : "") + '" data-fs="p:"><span class="fsnone">✖</span><small>None</small></button>' +
    (MAN ? Object.keys(MAN.p).filter(k => MAN.p[k].c === ui.cat) : []).map(k => '<button class="fspc' + (it[ui.cat] && it[ui.cat].p === k ? " on" : "") + '" data-fs="p:' + k + '"><span class="fsth" style="background-image:url(' + A + k + "-model.webp)\"></span><small>" + esc(NAMES[k] || k) + "</small></button>").join("") + "</div>";
  if (sl && sl.p && !NOTINT[sl.p]) {
    h += '<h4>\u{1F3A8} Color each part of the ' + esc(NAMES[sl.p]) + '</h4><div class="fsrow">' + secNames.map((n, i) => '<button class="fssec' + (ui.sec === i ? " on" : "") + '" data-fs="s:' + i + '"><i style="background:' + ((sl.s[i] || sl.s[0] || {}).a || "#fff") + '"></i>' + esc(n) + "</button>").join("") + "</div>" +
      '<div class="fsrow">' + PATS.map(([k, n]) => '<button class="fspat' + (ui.fab.t === k ? " on" : "") + '" data-fs="t:' + k + '">' + n + "</button>").join("") + "</div>" +
      '<div class="fssw">' + COLORS.map(c => '<button style="background:' + c + '" class="' + (ui.fab.a === c ? "on" : "") + '" data-fs="a:' + c + '" aria-label="color"></button>').join("") + "</div>" +
      (ui.fab.t !== "solid" ? '<small>Second color (the ' + ui.fab.t + "):</small>" + '<div class="fssw small">' + COLORS.map(c => '<button style="background:' + c + '" class="' + (ui.fab.b === c ? "on" : "") + '" data-fs="b:' + c + '" aria-label="color"></button>').join("") + "</div>" : "") +
      '<button class="btn small gold" data-fs="paint">\u{1F58C}️ Color the ' + esc(secNames[ui.sec] || "piece") + "</button>";
  }
  h += '<h4>✨ Trims <span class="small muted">(tap one to add it, then drag it anywhere)</span></h4><div class="fstrims">' + TRIMS.map(t => '<button data-fs="addtrim:' + t + '"><img src="' + A + "trim-" + t + '.webp" alt=""></button>').join("") + "</div></div></div>";
  return h;
}
function voteInfo(students, wk, T) {   // Nov 30: voting happens together in Morning mode now
  if (!T) return '<p class="lede">No contest this week.</p>';
  const E = entries(students, wk), champ = champBefore(students, addDays(azToday(), 1));
  return '<div class="fsdone"><img src="' + A + 'designer-duck-cheer.webp" alt=""><p class="lede">\u{1F5F3}\uFE0F We vote together in <b>Morning mode</b>, Tuesday to Friday! Every look is on the big screen: pick your favorite, then keep the champ or switch.</p><p><b>' + E.length + "</b> look" + (E.length === 1 ? "" : "s") + " entered so far.</p>" +
    (champ ? '<p>\u{1F451} Today\u2019s champ:</p><div class="fsvone">' + lookCv(fsOf(champ).e.look) + "</div>" : "") + "</div>";
}
/* 🗳️ Dec 14 (Ms. Ariana): the fashion vote moved out of Morning mode into the studio's Vote tab on Planet JP.
   Tuesday to Friday each student votes once a day: pick a favorite, then keep the champ or switch (same as the old morning vote,
   saved the same way in fs.mvh). Each day's most-voted look is that day's winner (the champ coming into the next day);
   Friday's winner is the week's winner, waiting for Ms. Ariana's OK on Monday. Names stay hidden. */
function studioVote(st, cls, students, wk, T, open) {
  if (!T) return '<p class="lede">No contest this week.</p>';
  const d = azToday(), E = entries(students, wk), others = E.filter(s => s.id !== st.id), champ = champBefore(students, d), mine = (fsOf(st).mvh || {})[d];
  const num = s => E.findIndex(x => x.id === s.id) + 1;
  const card = (s, act, label) => '<button class="fsvote" data-fs="' + act + '">' + lookCv(fsOf(s).e.look) + "<b>" + label + "</b></button>";
  const champBox = champ ? '<div class="fsvchamp"><span class="fsvcrown">\u{1F451}</span>' + lookCv(fsOf(champ).e.look) + "<p><b>The champ · Look #" + num(champ) + "</b><br><small>Yesterday’s winner. Keep it on top, or vote a new look in!</small></p></div>" : "";
  if (!fsVoteDay(cls)) return '<div class="fsdone"><img src="' + A + 'designer-duck-cheer.webp" alt=""><p class="lede">\u{1F5F3}️ Voting is <b>Tuesday to Friday</b> here in the studio. Enter your look in the Design tab!</p><p><b>' + E.length + "</b> look" + (E.length === 1 ? "" : "s") + " entered so far.</p></div>" + champBox;
  if (mine) { const f = E.find(s => s.id === mine.f);
    return '<div class="fsdone"><img src="' + A + 'designer-duck-cheer.webp" alt=""><p class="lede">Thanks for voting today! ' + (champ && mine.f === champ.id ? "You kept the champ \u{1F451}" : "Your vote is in ⭐") + "</p>" + (f ? '<div class="fsvone">' + lookCv(fsOf(f).e.look) + "</div>" : "") + '<p class="small">Today’s winner shows up tomorrow in the \u{1F451} Winners tab. Come back tomorrow to vote again!</p></div>'; }
  if (!open) return '<p class="lede">Voting opens when you land on Planet JP today.</p>' + champBox;
  if (others.length < 2 && !(others.length === 1 && champ)) return '<p class="lede">Not enough looks yet. Check back soon! (Enter your own look from the Design tab.)</p>' + champBox;
  const pk = ui.vpick && others.find(s => s.id === ui.vpick);
  if (pk && champ && pk.id !== champ.id && champ.id !== st.id)
    return '<p class="lede fsq">Keep the champ, or switch?</p><div class="fspair">' + card(champ, "vf:" + champ.id, "\u{1F451} Keep the champ") + card(pk, "vf:" + pk.id, "⭐ Switch to my pick") + '</div><button class="btn ghost" data-fs="vback">← Pick again</button>';
  return champBox + '<p class="lede fsq">Which look fits <b>' + esc(T.t) + '</b> best? <span class="small muted">(tap your favorite, names are hidden)</span></p>' +
    '<div class="fsvpick">' + others.map(s => card(s, "vp:" + s.id, (champ && champ.id === s.id ? "\u{1F451} " : "") + "#" + num(s))).join("") + "</div>";
}
// 👑 each day's winner this week (days before today), so students can see who won each day
function dailyWinners(cls, students, wk) {
  if (!themeOf(cls)) return "";
  const d = azToday(), rows = []; for (let x = wk; x < d; x = addDays(x, 1)) { const w = dayWinner(students, x, wk); if (w) rows.push({ x, w }); }
  if (!rows.length) return '<p class="small muted" style="margin-top:8px;">No daily winners yet this week. Vote Tuesday to Friday!</p>';
  const E = entries(students, wk), DN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return '<h3 style="margin:12px 0 6px;">\u{1F4C5} This week’s daily winners</h3><div class="fsrrest fsdaily">' + rows.map(r => '<div class="fsvcard">' + lookCv(fsOf(r.w.s).e.look) + "<b>" + DN[new Date(r.x + "T12:00:00").getDay()] + " · #" + (E.findIndex(s => s.id === r.w.s.id) + 1) + "</b><small>" + r.w.n + " vote" + (r.w.n === 1 ? "" : "s") + "</small></div>").join("") + "</div>";
}
function votePage(st, students, wk, T) {
  if (!T) return '<p class="lede">No contest this week.</p>';
  const v = fsOf(st).vd || {}, done = v.d === azToday() ? Number(v.n) || 0 : 0, P = todaysPairs(st, students, wk);
  if (!P.length) return '<p class="lede">Not enough entries yet. Check back soon! (Enter your own look from the Design tab.)</p>';
  if (done >= P.length) return '<div class="fsdone"><img src="' + A + 'designer-duck-cheer.webp" alt=""><p class="lede">Thanks for voting today! Come back tomorrow for 2 new pairs.</p></div>';
  const [a, b] = P[done];
  return '<p class="lede fsq">Which one fits <b>' + esc(T.t) + "</b> best? <span class='small muted'>(pair " + (done + 1) + " of " + P.length + ", names are hidden)</span></p>" +
    '<div class="fspair">' + [a, b].map(s => '<button class="fsvote" data-fs="vote:' + esc(s.id) + '">' + lookCv(fsOf(s).e.look) + "<b>❤️ This one!</b></button>").join("") + "</div>";
}
function showPage(cls, students) {
  const W = cls && cls.fsWin, T = themeOf(cls), n = entries(students, wkOf()).length;
  return '<div class="fsshow">' + (W ? '<div class="fswin">' + lookCv(W.look) + "<div><h3>\u{1F451} Duck Announcer</h3><p><b>" + esc(W.n) + "</b> won <b>" + esc(W.t || "") + "</b>!</p></div></div>" : '<p class="lede">No winner announced yet.</p>') +
    (T ? '<p class="small">This week: <b>' + esc(T.t) + "</b> · " + n + " entr" + (n === 1 ? "y" : "ies") + " so far</p>" : "") + "</div>";
}
const curSlot = () => D.it[ui.slot] || null;
// Nov 30: the color + pattern buttons always show (and change) the part you picked, nothing else
function loadFab() { const s = curSlot(), f = s && s.s && (s.s[ui.sec] || s.s[0]); if (f) ui.fab = Object.assign({ b: "#FFFFFF" }, f); }
function act(a, v) {
  const it = D.it;
  if (a === "v") { ui.view = v; ui.msg = ""; return rer(); }
  if (a === "m") { D.m = v; return rer(); }
  if (a === "tuck") { D.tuck = D.tuck === 0 ? 1 : 0; return rer(); }
  if (a === "c") { ui.cat = v; ui.slot = v; ui.sec = 0; loadFab(); return rer(); }
  if (a === "p") {
    if (!v) delete it[ui.cat];
    else { it[ui.cat] = { p: v, s: (it[ui.cat] && it[ui.cat].s) || [{ t: "solid", a: ui.fab.a, b: ui.fab.b }] };
      if (ui.cat === "dress") { delete it.top; delete it.bottom; } if (ui.cat === "top" || ui.cat === "bottom") delete it.dress; }
    ui.slot = ui.cat; ui.sec = 0; loadFab(); return rer();
  }
  if (a === "s") { ui.sec = Number(v); loadFab(); return rer(); }
  if (a === "t") { ui.fab.t = v; return act("paint"); }
  if (a === "a") { ui.fab.a = v; return act("paint"); }
  if (a === "b") { ui.fab.b = v; return act("paint"); }
  if (a === "paint") { const s = curSlot(); if (s) { s.s = s.s || []; s.s[ui.sec] = Object.assign({}, ui.fab); if (ui.sec && !s.s[0]) s.s[0] = Object.assign({}, ui.fab); } return rer(); }
  if (a === "addtrim") { D.tr = (D.tr || []).concat([{ t: v, x: 50, y: 55, z: 1, r: 0, c: ui.fab.a }]).slice(-20); ui.trim = D.tr.length - 1; return rer(); }
  if (a === "tc" && D.tr[ui.trim]) { D.tr[ui.trim].c = v; return rer(); }
  if (a === "tz" && D.tr[ui.trim]) { const t = D.tr[ui.trim]; t.z = Math.max(0.4, Math.min(3, (t.z || 1) + Number(v) * 0.2)); return rer(); }
  if (a === "tr" && D.tr[ui.trim]) { D.tr[ui.trim].r = ((D.tr[ui.trim].r || 0) + 30) % 360; return rer(); }
  if (a === "tdel" && D.tr[ui.trim]) { D.tr.splice(ui.trim, 1); ui.trim = -1; return rer(); }
  if (a === "reset") { D = blank(); ui.trim = -1; return rer(); }
  if (!C || !C.open) return;
  const fs = Object.assign({}, fsOf(C.st));
  if (a === "gal") { window.dispatchEvent(new CustomEvent("ck-gal-look", { detail: { look: JSON.parse(JSON.stringify(D)), name: themeOf(C.cls) ? themeOf(C.cls).t || "" : "" } })); return; }   // 🎨 Nov 30: to the Star Gallery
  if (a === "save") { fs.look = JSON.parse(JSON.stringify(D)); return save({ fs }, "Saved! \u{1F4BE}"); }
  if (a === "enter") { const T = themeOf(C.cls); if (!T) return; fs.look = JSON.parse(JSON.stringify(D)); fs.e = { wk: wkOf(), look: fs.look, t: T.t }; return save({ fs }, "You’re in the " + T.t + " contest! \u{1F451}"); }
  // 🗳️ Dec 14: the studio vote (pick → keep the champ or switch), one a day, saved in fs.mvh like the old morning vote
  if (a === "vback") { ui.vpick = null; return rer(); }
  if (a === "vp" || a === "vf") {
    const d = azToday(), wk = wkOf(), E = entries(C.students, wk).filter(s => s.id !== C.st.id), champ = champBefore(C.students, d);
    if (!fsVoteDay(C.cls) || (fs.mvh || {})[d] || !E.some(s => s.id === v)) return;
    if (a === "vp" && champ && v !== champ.id && champ.id !== C.st.id) { ui.vpick = v; return rer(); }
    const mvh = {}; Object.entries(fs.mvh || {}).forEach(([k, x]) => { if (k >= wk) mvh[k] = x; }); mvh[d] = { p: a === "vf" ? ui.vpick || v : v, f: v }; fs.mvh = mvh; ui.vpick = null;
    return save({ fs }, "Vote counted! ❤️");
  }
  if (a === "vote") {
    const wk = wkOf(), d = azToday(), vd = fs.vd && fs.vd.d === d ? fs.vd : { d, n: 0 }, P = todaysPairs(C.st, C.students, wk);
    if (vd.n >= P.length || !P[vd.n] || !P[vd.n].some(s => s.id === v)) return;
    const vt = fs.vt && fs.vt.wk === wk ? fs.vt : { wk, w: [] };
    fs.vt = { wk, w: vt.w.concat([v]) }; fs.vd = { d, n: vd.n + 1 }; return save({ fs }, "Vote counted! ❤️");
  }
}
if (typeof document !== "undefined") {
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-fs]"); if (!b) return; const s = b.dataset.fs, i = s.indexOf(":"); act(i < 0 ? s : s.slice(0, i), i < 0 ? "" : s.slice(i + 1)); });
  let drag = null;
  document.addEventListener("pointerdown", ev => { const t = ev.target.closest && ev.target.closest("[data-fstrim]"); if (!t || !D) return; ev.preventDefault();
    const i = Number(t.dataset.fstrim), box = document.getElementById("fsDuck").getBoundingClientRect(); drag = { i, box, el: t }; ui.trim = i;
    document.querySelectorAll(".fstrim.on").forEach(e => e.classList.remove("on")); t.classList.add("on"); });
  document.addEventListener("pointermove", ev => { if (!drag) return; const t = D.tr[drag.i]; if (!t) return;
    t.x = Math.max(0, Math.min(100, (ev.clientX - drag.box.left) / drag.box.width * 100)); t.y = Math.max(0, Math.min(100, (ev.clientY - drag.box.top) / drag.box.height * 100));
    drag.el.style.left = t.x + "%"; drag.el.style.top = t.y + "%"; });
  document.addEventListener("pointerup", () => { if (drag) { drag = null; rer(); } });
}

/* ---------- 👑 Announcements + the console (approve the winner in the Morning setup) ---------- */
export function fsNews(cls, students) {
  const W = cls && cls.fsWin, T = themeOf(cls); let h = "";
  // 👑 Dec 2 (Ms. Ariana): the look the class voted for is today's Duck Announcer (after today's vote is revealed, today's
  // winner; before it, the champ from the last vote this week). Looks only, no names, like the reveal.
  if (students && T) { const d = azToday(), wk = wkOf(d), today = fsRevealed(cls) ? dayWinner(students, d, wk) : null, c = today ? today.s : champBefore(students, d);
    if (c && fsOf(c).e && fsOf(c).e.wk === wk) { fsPaint(); const num = entries(students, wk).findIndex(x => x.id === c.id) + 1;
      h += '<div class="card spcard sp-visit fsnews fswinnews fstoday"><span class="fswcrown">\u{1F451}</span>' + lookCv(fsOf(c).e.look) + '<div><small>\u{1F399}\uFE0F TODAY\u2019S DUCK ANNOUNCER</small><b>Look #' + num + "</b><p>The class voted this look the champ of <b>" + esc(T.t) + "</b>! It\u2019s reading today\u2019s announcements.</p></div></div>"; } }
  // 👗 Nov 30 (Ms. Ariana): this week's fashion theme is on Announcements too
  if (T) h += '<div class="card spcard sp-visit fsnews fstheme"><img src="' + A + 'designer-duck-cheer.webp" alt=""><div><small>\u{1F457} THIS WEEK\u2019S FASHION THEME</small><b>' + esc(T.t) + "</b>" + (T.tip ? "<p>" + esc(T.tip) + "</p>" : "") + '<p class="fsthint">Design your look in the Fashion Studio on Planet JP. Vote for your favorite look there, Tuesday to Friday!</p></div></div>';
  if (W && W.wk === addDays(wkOf(), -7)) { fsPaint(); h += '<div class="card spcard sp-visit fsnews fswinnews"><span class="fswcrown">\u{1F451}</span>' + lookCv(W.look) + '<div><small>\u{1F457} LAST WEEK\u2019S FASHION WINNER</small><b>' + esc(W.n) + "</b><p>Winner of the <b>" + esc(W.t || "") + "</b> fashion contest, and this week\u2019s Duck Announcer!</p></div></div>"; }
  return h;
}
let TC = null;
export function fsConsole(c) { TC = c; }
export function fsSetupHTML(cls, students) {
  const last = addDays(wkOf(), -7), T = themeOf(cls, last), C = weekChamp(students, last), R = C ? C.list.slice(0, 3) : tally(students, last).slice(0, 3), W = cls && cls.fsWin, now = themeOf(cls);
  let h = '<div class="card mxcard fssetup" id="fsSetupCard"><div class="card-head"><h2>\u{1F457} Fashion contest winner</h2><span class="fact">' + (now ? "this week: " + esc(now.t) + " \u00b7 students vote Tue\u2013Fri in the Fashion Studio on Planet JP" : "no contest this week") + "</span></div>";
  if (W && W.wk === last) h += '<p class="small">\u2705 Approved: <b>' + esc(W.n) + "</b> is on Announcements this week. <button class=\"btn small ghost\" data-fst=\"undo\">Take it down</button></p>";
  else if (!T || !R.length) h += '<p class="small muted">No entries from last week' + (T ? " (" + esc(T.t) + ")" : "") + ".</p>";
  else h += '<p class="small">Last week\u2019s theme: <b>' + esc(T.t) + "</b>." + (C ? " \u{1F451} The winner of the last vote day is <b>" + esc(C.s.name) + "</b>." : "") + " Approve to put the winner on Announcements:</p><div class=\"fsres\">" +
    R.map((r, i) => '<div class="fsresrow">' + lookCv(fsOf(r.s).e.look, "sm") + "<span><b>" + (C && C.s.id === r.s.id ? "\u{1F451} " : (i + 1) + ". ") + esc(r.s.name) + "</b><small>" + r.n + " vote" + (r.n === 1 ? "" : "s") + (C ? " (last vote day)" : "") + '</small><button class="btn small' + (i ? " ghost" : " gold") + '" data-fst="ok:' + esc(r.s.id) + '">\u2705 Approve</button></span></div>').join("") + "</div>";
  h += '<details class="small" style="margin-top:6px;"><summary>Change a week’s theme</summary><div class="row" style="gap:6px;margin-top:6px;"><input id="fsThemeIn" class="mxin" maxlength="40" placeholder="' + esc(now ? now.t : "Theme") + '"><button class="btn small" data-fst="theme">Use for this week</button><button class="btn small ghost" data-fst="themeoff">No contest this week</button><button class="btn small ghost" data-fst="themereset">Back to the list</button></div></details></div>';
  fsPaint(); return h;
}
if (typeof document !== "undefined") document.addEventListener("click", async ev => {
  const b = ev.target.closest && ev.target.closest("[data-fst]"); if (!b || !TC) return;
  const [a, id] = b.dataset.fst.split(":"), cls = TC.cls(), students = TC.students(), last = addDays(wkOf(), -7), wk = wkOf();
  if (a === "ok") { const s = students.find(x => x.id === id), T = themeOf(cls, last); if (!s || !fsOf(s).e) return;
    await TC.save({ fsWin: { wk: last, id, n: s.name, t: T ? T.t : "", look: fsOf(s).e.look } }, "\u{1F451} " + s.name + " is the Duck Announcer!"); }
  if (a === "undo") await TC.save({ fsWin: null }, "Taken down.");
  const th = Object.assign({}, (cls && cls.fsTheme) || {});
  if (a === "theme") { const v = String((document.getElementById("fsThemeIn") || {}).value || "").replace(/[<>]/g, "").trim().slice(0, 40); if (!v) return; th[wk] = v; await TC.save({ fsTheme: th }, "This week’s theme: " + v); }
  if (a === "themeoff") { th[wk] = "off"; await TC.save({ fsTheme: th }, "No fashion contest this week."); }
  if (a === "themereset") { delete th[wk]; await TC.save({ fsTheme: th }, "Back to the theme list."); }
});

/* ---------- 🗳️ Nov 30 (Ms. Ariana): the fashion vote is a Morning mode step (Tuesday–Friday while a theme is on) ----------
   Every morning the big screen shows EVERY entry this week (names hidden). On their screens students pick their favorite;
   if there's a champ from an earlier morning, they then choose: keep the champ, or switch to the look they just picked.
   Each morning's most-voted look is the new champ; the last champ of the week is the winner, waiting for Ms. Ariana's OK.
   Saved on the student (one save per vote): fs.mvh = { "YYYY-MM-DD": { p: picked id, f: final id } } (this week only). */
export const fsVoteDay = cls => { const d = new Date(azToday() + "T12:00:00").getDay(); return d >= 2 && d <= 5 && !!themeOf(cls) && !((cls && cls.offDays) || {})[azToday()]; };
const dayVotes = (students, d) => { const n = {}; (students || []).forEach(s => { const v = (fsOf(s).mvh || {})[d]; if (v && v.f) n[v.f] = (n[v.f] || 0) + 1; }); return n; };
function dayWinner(students, d, wk) { const n = dayVotes(students, d), E = entries(students, wk); let best = null, bn = 0; E.forEach(s => { if ((n[s.id] || 0) > bn) { best = s; bn = n[s.id]; } }); return best ? { s: best, n: bn } : null; }
export function champBefore(students, d) {   // the champ coming into day d (the winner of the latest earlier morning this week)
  const wk = wkOf(d); for (let x = addDays(d, -1); x >= wk; x = addDays(x, -1)) { const w = dayWinner(students, x, wk); if (w) return w.s; } return null;
}
export function weekChamp(students, wk) {   // the last champ of week wk + its last morning's votes
  for (let x = addDays(wk, 6); x >= wk; x = addDays(x, -1)) { const w = dayWinner(students, x, wk); if (w) { const n = dayVotes(students, x); return { s: w.s, d: x, list: entries(students, wk).map(s => ({ s, n: n[s.id] || 0 })).sort((a, b) => b.n - a.n) }; } }
  return null;
}
// 👑 Dec 1 (Ms. Ariana): "Reveal today's winner" right after the vote (cls.fsRev = { d, at }). Looks only, no names. Voting closes once it's revealed.
export const fsRevealed = cls => !!(cls && cls.fsRev && cls.fsRev.d === azToday());
export function fsRevealInfo(students) {
  const d = azToday(), wk = wkOf(), w = dayWinner(students, d, wk), before = champBefore(students, d), n = dayVotes(students, d);
  const voted = (students || []).filter(s => (fsOf(s).mvh || {})[d]).length, E = entries(students, wk);
  return { w, stays: !!(w && before && before.id === w.s.id), first: !before, voted, num: w ? E.findIndex(s => s.id === w.s.id) + 1 : 0,
    rest: E.filter(s => !w || s.id !== w.s.id).map(s => ({ s, n: n[s.id] || 0, num: E.findIndex(x => x.id === s.id) + 1 })).sort((a, b) => b.n - a.n) };
}
const confetti = () => '<div class="fsrconf" aria-hidden="true">' + Array.from({ length: 40 }, (_, i) => '<i style="left:' + ((i * 37) % 100) + "%;animation-delay:" + ((i * 97) % 1800) + "ms;background:" + ["#FFD34D", "#FF7AD9", "#7AE7FF", "#8BF08B", "#B08CFF"][i % 5] + '"></i>').join("") + "</div>";
function revealScreen(cls, students) {
  const T = themeOf(cls), R = fsRevealInfo(students); fsPaint();
  if (!R.w) return '<div class="mxscreen fsvscreen fsreveal"><div class="fsvhead"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h1>No votes yet today!</h1></div></div>';
  const fri = new Date(azToday() + "T12:00:00").getDay() === 5;
  return '<div class="mxscreen fsvscreen fsreveal">' + confetti() + '<div class="fsvhead"><span class="mxwtag">\u{1F457} ' + esc(T ? T.t : "FASHION VOTE") + "</span><h1>" +
    (fri ? "\u{1F3C6} This week’s winning look!" : R.stays ? "\u{1F451} The champ stays!" : R.first ? "\u{1F451} Our first champ!" : "\u{1F451} A NEW champ!") + "</h1></div>" +
    '<div class="fsrwin"><span class="fsrcrown">\u{1F451}</span>' + lookCv(fsOf(R.w.s).e.look) + "<b>Look #" + R.num + "</b><em>" + R.w.n + " vote" + (R.w.n === 1 ? "" : "s") + "</em></div>" +
    (R.rest.length ? '<div class="fsrrest">' + R.rest.slice(0, 12).map(x => '<div class="fsvcard">' + lookCv(fsOf(x.s).e.look) + "<b>#" + x.num + "</b><small>" + x.n + " vote" + (x.n === 1 ? "" : "s") + "</small></div>").join("") + "</div>" : "") +
    "<p class=\"fsrnote\">" + R.voted + " voted · " + (fri ? "Ms. Ariana will share the winner soon!" : "Tomorrow: keep the champ, or pick a new favorite!") + "</p></div>";
}
export function fsVoteScreen(cls, students) {
  if (fsRevealed(cls)) return revealScreen(cls, students);
  const T = themeOf(cls), wk = wkOf(), E = entries(students, wk), d = azToday(), champ = champBefore(students, d), n = dayVotes(students, d);
  const voted = (students || []).filter(s => (fsOf(s).mvh || {})[d]).length;
  fsPaint();
  // 👑 Dec 2 (Ms. Ariana): when there's a champ, the big screen shows the face-off too: the champ vs the look most students
  // picked as their challenger, with how many are keeping the champ and how many are switching (looks only, no names)
  let duel = "";
  if (champ && E.length >= 2) { const pk = {}; let keep = 0, sw = 0;
    (students || []).forEach(s => { const v = (fsOf(s).mvh || {})[d]; if (!v) return; if (v.p && v.p !== champ.id) pk[v.p] = (pk[v.p] || 0) + 1; if (v.f) { if (v.f === champ.id) keep++; else sw++; } });
    const top = E.filter(s => s.id !== champ.id).sort((a, b) => (pk[b.id] || 0) - (pk[a.id] || 0))[0], num = s => E.findIndex(x => x.id === s.id) + 1;
    duel = '<div class="fsduel"><div class="fsdside champ"><span class="fsvcrown">\u{1F451}</span>' + lookCv(fsOf(champ).e.look) + "<b>The champ \u00b7 #" + num(champ) + "</b><em>" + keep + " keeping it</em></div>" +
      '<div class="fsdvs">VS</div>' +
      (top && pk[top.id] ? '<div class="fsdside">' + lookCv(fsOf(top).e.look) + "<b>Top challenger \u00b7 #" + num(top) + "</b><em>" + sw + " switching</em></div>"
        : '<div class="fsdside wait"><b>Who will challenge the champ?</b><em>Pick your favorite on your screen, then keep the champ or switch!</em></div>') + "</div>"; }
  return '<div class="mxscreen fsvscreen' + (duel ? " hasduel" : "") + '">' + duel + '<div class="fsvhead"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h1>Which look fits <b>' + esc(T ? T.t : "the theme") + "</b> best?</h1><p>Vote on your own screen! " + voted + " voted so far" + (champ ? " · \u{1F451} = the champ" : "") + "</p></div>" +
    (E.length < 2 ? '<p class="fsvnone">Not enough looks yet. Enter yours in the Fashion Studio on Planet JP!</p>' :
    '<div class="fsvgrid">' + E.map((s, i) => '<div class="fsvcard' + (champ && champ.id === s.id ? " champ" : "") + '">' + (champ && champ.id === s.id ? '<span class="fsvcrown">\u{1F451}</span>' : "") + lookCv(fsOf(s).e.look) + "<b>#" + (i + 1) + "</b></div>").join("") + "</div>") + "</div>";
}
let vRoot = null, vSig = "", vPick = null, vDone = {}, vRevDone = {};
export function fsVoteSync(o) {   // o = { cls, st, students, step, patch } from the student page (Morning mode)
  const on = o && o.step && o.step.k === "fsvote" && o.st; if (!on) { if (vRoot) { vRoot.remove(); vRoot = null; vSig = ""; } return false; }
  const d = azToday(), wk = wkOf(), st = o.st, mine = (fsOf(st).mvh || {})[d], E = entries(o.students, wk).filter(s => s.id !== st.id), champ = champBefore(o.students, d);
  const rev = fsRevealed(o.cls);
  if (rev ? vRevDone[d] : vDone[d]) { if (vRoot) { vRoot.remove(); vRoot = null; } return true; }
  const sig = (rev ? "R|" : "") + d + "|" + JSON.stringify(mine || null) + "|" + (vPick || "") + "|" + E.map(s => s.id).join(",") + "|" + (champ ? champ.id : ""); if (vRoot && sig === vSig) return true; vSig = sig;
  if (!vRoot) { vRoot = document.createElement("div"); vRoot.id = "fsvroot"; document.body.appendChild(vRoot); }
  const T = themeOf(o.cls); let h;
  const card = (s, act, label) => '<button class="fsvote" data-fsv="' + act + '">' + lookCv(fsOf(s).e.look) + "<b>" + label + "</b></button>";
  if (rev) { const R = fsRevealInfo(o.students), fri = new Date(d + "T12:00:00").getDay() === 5, me = R.w && R.w.s.id === st.id;
    h = '<div class="mxsbox fsvbox">' + confetti() + '<span class="mxwtag">\u{1F457} FASHION VOTE</span><h2>' + (!R.w ? "Voting is closed!" : fri ? "\u{1F3C6} This week\u2019s winning look!" : R.stays ? "\u{1F451} The champ stays!" : "\u{1F451} Today\u2019s winner!") + "</h2>" +
      (R.w ? '<div class="fsvone">' + lookCv(fsOf(R.w.s).e.look) + "</div>" : "") + '<p class="mxthanks">' + (me ? "\u{1F389} That\u2019s YOUR look! Shh, it\u2019s a secret\u2026" : R.w ? "Look #" + R.num + " \u00b7 " + R.w.n + " vote" + (R.w.n === 1 ? "" : "s") : "") + '</p><button class="btn" data-fsv="rclose">OK</button></div>'; }
  else if (mine) { const f = E.concat([st]).find(s => s.id === mine.f);
    h = '<div class="mxsbox fsvbox"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h2>Thanks for voting!</h2>' + (f ? '<div class="fsvone">' + lookCv(fsOf(f).e.look) + "</div>" : "") + '<p class="mxthanks">' + (champ && mine.f === champ.id ? "You kept the champ \u{1F451}" : "Your vote is in ⭐") + '</p><button class="btn" data-fsv="close">Done</button></div>'; }
  else if (E.length < 2 && !(E.length === 1 && champ)) h = '<div class="mxsbox fsvbox"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h2>Not enough looks yet!</h2><p class="mxthanks">Enter yours in the Fashion Studio on Planet JP.</p><button class="btn" data-fsv="close">OK</button></div>';
  else if (vPick && champ && vPick !== champ.id && champ.id !== st.id) { const p = E.find(s => s.id === vPick);
    h = '<div class="mxsbox fsvbox"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h2>Keep the champ, or switch?</h2><div class="fspair">' + card(champ, "fin:" + champ.id, "\u{1F451} Keep the champ") + card(p, "fin:" + p.id, "⭐ Switch to my pick") + '</div><button class="btn ghost" data-fsv="back">← Pick again</button></div>'; }
  else h = '<div class="mxsbox fsvbox wide"><span class="mxwtag">\u{1F457} FASHION VOTE</span><h2>Which look fits <b>' + esc(T ? T.t : "the theme") + "</b> best?</h2><p class=\"fsvhint\">Tap your favorite (names are hidden).</p>" +
    '<div class="fsvpick">' + E.map(s => card(s, "pick:" + s.id, (champ && champ.id === s.id ? "\u{1F451} " : "") + "#" + (entries(o.students, wk).findIndex(x => x.id === s.id) + 1))).join("") + '</div><button class="btn ghost" data-fsv="close">Later</button></div>';
  vRoot.innerHTML = '<div class="mxsdim"></div>' + h; vRoot._o = o; fsPaint(); return true;
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-fsv]"); if (!b || !vRoot || !vRoot._o) return; const o = vRoot._o, [a, id] = b.dataset.fsv.split(":"), d = azToday();
  if (a === "rclose") { vRevDone[d] = 1; vRoot.remove(); vRoot = null; return; }
  if (fsRevealed(o.cls)) return;   // voting is closed once it's revealed
  if (a === "close") { vDone[d] = 1; vRoot.remove(); vRoot = null; return; }
  if (a === "back") { vPick = null; vSig = ""; return fsVoteSync(o); }
  const champ = champBefore(o.students, d);
  const finish = (p, f) => { const fs = Object.assign({}, fsOf(o.st)), wk = wkOf(), mvh = {}; Object.entries(fs.mvh || {}).forEach(([k, v]) => { if (k >= wk) mvh[k] = v; }); mvh[d] = { p, f }; fs.mvh = mvh; o.st.fs = fs; vPick = null; vSig = ""; if (o.patch) o.patch({ fs }); fsVoteSync(o); };
  if (a === "pick") { if (champ && id !== champ.id && champ.id !== o.st.id) { vPick = id; vSig = ""; return fsVoteSync(o); } return finish(id, id); }
  if (a === "fin") return finish(vPick, id);
});
