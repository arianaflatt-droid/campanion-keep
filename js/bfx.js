/* ---------- ✨ Battle look (Dec 1, Ms. Ariana's battle art in assets/battle/) ----------
   Shared by the Battle Dome, the 1-on-1 Arena and the Grade Level Quest guardian battles.
   Only draws pictures: it never changes a battle or saves anything.
   Art: bg-dome / bg-arena / bg-quest, vs-banner, hp-frame, move-button, your-turn, win-banner, lose-banner,
   faint-burst, crit-burst, fx-<type> (17 types), st-<burn|poison|freeze|stun|shield|heal>,
   sp-cutin / sp-ultra / sp-legend, super-effective, not-effective, miss. */
import { esc } from "./game.js?v=20261209i";
import { MOVES } from "./collect.js?v=20261209i";

export const BA = "assets/battle/";
export const BG = { dome: BA + "bg-dome.webp", arena: BA + "bg-arena.webp", quest: BA + "bg-quest.webp" };
const TYPES = ["fire", "water", "nature", "earth", "rock", "air", "electric", "ice", "light", "dark", "ghost", "poison", "steel", "arcane", "crystal", "dragon", "normal"];
export const fxSrc = t => { const k = String(t || "").toLowerCase(); return BA + "fx-" + (TYPES.includes(k) ? k : "normal") + ".webp"; };

// which type a logged hit was (from the attacker + the move name; the log itself doesn't store it)
export function hitInfo(att, e) {
  const name = String(e.atk || "");
  const spKey = Object.keys(MOVES).find(k => MOVES[k].special && MOVES[k].name === name);
  if (spKey) return { type: MOVES[spKey].type || att.type, sp: att.ultra || att.rarity === "Ultra" ? "u" : "l", name };
  if (att.alt && att.alt.name === name) return { type: att.alt.type || att.type, sp: "", name };
  const more = (att.more || []).find(x => x.alt && x.alt.name === name);
  if (more) return { type: more.alt.type || att.type, sp: "", name };
  return { type: att.type, sp: "", name };
}

/* One hit: the type effect flies from the attacker (from) to the target (to), bursts, and shows the number.
   from / to are { x, y } in % of the field. delay in ms lets several hits play one after another. */
export function hitFx(e, type, from, to, delay) {
  const d = (delay || 0) / 1000, src = fxSrc(type);
  const at = (p, extra) => "left:" + p.x + "%;top:" + p.y + "%;animation-delay:" + (d + (extra || 0)).toFixed(2) + "s";
  let h = '<div class="bx' + (e.crit ? " crit" : "") + '">';
  if (!e.miss) h += '<img class="bxfly" src="' + src + '" alt="" style="' + at(from) + ";--fx:" + from.x + "%;--fy:" + from.y + "%;--tx:" + to.x + "%;--ty:" + to.y + '%">' +
    '<img class="bxboom" src="' + src + '" alt="" style="' + at(to, .42) + '">';
  if (e.crit && !e.miss) h += '<img class="bxcrit" src="' + BA + 'crit-burst.webp" alt="" style="' + at(to, .5) + '">';
  if (e.miss) h += '<img class="bxtag" src="' + BA + 'miss.webp" alt="" style="' + at(to, .3) + '">';
  else if (e.weak) h += '<img class="bxtag" src="' + BA + 'super-effective.webp" alt="" style="' + at({ x: to.x + 9, y: to.y - 14 }, .55) + '">';
  else if (e.guarded) h += '<img class="bxtag" src="' + BA + 'not-effective.webp" alt="" style="' + at({ x: to.x + 9, y: to.y - 14 }, .55) + '">';
  h += '<span class="bxnum' + (e.crit ? " crit" : e.weak ? " weak" : "") + '" style="' + at({ x: to.x, y: to.y - 18 }, .5) + '">' +
    (e.miss ? (e.dodged ? "DODGED!" : "MISS!") : (e.crit ? "CRITICAL! " : "") + "-" + e.dmg + (e.weak ? "<small>super effective!</small>" : e.guarded ? "<small>guarded</small>" : "")) + "</span>";
  return h + "</div>";
}
export const faintFx = (p, delay) => '<img class="bxfaint" src="' + BA + 'faint-burst.webp" alt="" style="left:' + p.x + "%;top:" + p.y + "%;animation-delay:" + ((delay || 0) / 1000).toFixed(2) + 's">';
// a status picture over a creature (from an effect line: burn, poison, freeze/dazzle, stun, shield, heal)
export function statusOf(t) {
  const s = String(t || "").toLowerCase();
  if (/burn/.test(s)) return "burn"; if (/poison|venom/.test(s)) return "poison";
  if (/freez|frozen|chill|ice/.test(s)) return "freeze"; if (/dazzle|daze|stun|dizzy/.test(s)) return "stun";
  if (/shield|guard|less damage|defense goes up/.test(s)) return "shield"; if (/heal/.test(s)) return "heal";
  return "";
}
export const statusFx = (k, p, delay) => k ? '<img class="bxstat" src="' + BA + "st-" + k + '.webp" alt="" style="left:' + p.x + "%;top:" + p.y + "%;animation-delay:" + ((delay || 0) / 1000).toFixed(2) + 's">' : "";
// 🌟 special move: a full-screen flash with the creature and the move name
export function cutinFx(kind, img, name, delay) {
  const bg = kind === "u" ? "sp-ultra" : kind === "l" ? "sp-legend" : "sp-cutin";
  return '<div class="bxcut ' + (kind || "s") + '" style="animation-delay:' + ((delay || 0) / 1000).toFixed(2) + "s;background-image:url(" + BA + bg + '.webp)">' +
    (img ? '<img src="' + esc(img) + '" alt="">' : "") + "<b>" + esc(name) + "</b><small>" + (kind === "u" ? "ULTRA SPECIAL!" : "SPECIAL MOVE!") + "</small></div>";
}
// ⚔️ the VS intro when a battle starts
export function vsFx(aImg, aName, bImg, bName) {
  return '<div class="bxvs"><div class="l"><img src="' + esc(aImg) + '" alt=""><b>' + esc(aName) + '</b></div><img class="v" src="' + BA + 'vs-banner.webp" alt="VS"><div class="r"><img src="' + esc(bImg) + '" alt=""><b>' + esc(bName) + "</b></div></div>";
}
// 🏆 win / good-try crest at the top of a result panel
export const crest = win => '<img class="bxcrest' + (win ? " win" : "") + '" src="' + BA + (win ? "win-banner" : "lose-banner") + '.webp" alt="">';
// ❤️ the framed HP bar (the frame picture with the colored bar inside its window)
export function hpFrame(cur, max, small) {
  const p = Math.max(0, Math.min(100, (Number(cur) || 0) / Math.max(1, Number(max) || 1) * 100));
  return '<span class="bxhp' + (p <= 25 ? " low" : p <= 50 ? " mid" : "") + '"><i style="width:' + p.toFixed(1) + '%"></i></span>' + (small === false ? "" : "<small>" + Math.max(0, cur) + " / " + max + "</small>");
}
// play every event of one round in order (Dome + Quest): side A = the student, positions given by the screen
export function roundFx(bt, evs, pos) {
  let h = "", t = 0;
  (evs || []).forEach(e => {
    if (e.k === "hit") {
      const att = (bt.team[e.s] || [])[e.ai] || {}, info = hitInfo(att, e), from = pos[e.s], to = pos[e.s === "A" ? "B" : "A"];
      if (info.sp) { h += cutinFx(info.sp, att.img, info.name, t); t += 1100; }
      h += hitFx(e, info.type, from, to, t); t += 900;
    } else if (e.k === "faint") { h += faintFx(pos[e.s], t); t += 600; }
    else if (e.k === "poison" || e.k === "daze") { h += statusFx(e.k === "poison" ? "poison" : "stun", pos[e.s === "A" ? "B" : "A"], t); t += 450; }
    else if (e.k === "psn") { h += statusFx(e.burn ? "burn" : "poison", pos[e.s], t); t += 400; }
    else if (e.k === "heal") { h += statusFx("heal", pos[e.s], t); t += 500; }
    else if (e.k === "guard") { h += statusFx("shield", pos[e.s], t); t += 400; }
    else if (e.k === "ux") {
      if (e.sp) { const f = (bt.team[e.s] || [])[e.i] || {}; h += cutinFx("u", f.img, String(e.t || "").replace(/^.*ULTRA SPECIAL:\s*/, "").split("!")[0], t); t += 1200; }
      else { const k = statusOf(e.t); if (k && pos[e.s]) { h += statusFx(k, pos[e.s], t); t += 450; } }
    }
  });
  return h ? '<div class="bxlayer">' + h + "</div>" : "";
}
// measure where the two creatures really are on screen (as % of the field), then add the round's effects there
export function placeFx(field, mineImg, themImg, build) {
  if (!field || !mineImg || !themImg) return;
  const F = field.getBoundingClientRect(), c = el => { const r = el.getBoundingClientRect(); return { x: (r.left + r.width / 2 - F.left) / F.width * 100, y: (r.top + r.height / 2 - F.top) / F.height * 100 }; };
  const html = build({ A: c(mineImg), B: c(themImg) }); if (html) field.insertAdjacentHTML("beforeend", html);
}
