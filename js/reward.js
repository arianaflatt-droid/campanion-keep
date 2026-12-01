/* ---------- 🎉 Reward Time! (Nov 29, Ms. Ariana) ----------
   When a student has something they EARNED waiting (eggs to hatch, boss attacks, Turducken / Grinch-a-Duck energy,
   whole-class event ingredients, presents, an open vault, Season Pass rewards, a guardian battle, the Kingdom…),
   an exciting "REWARD TIME!" pop-up shows what they earned, each with a GO button that takes them right there.
   It only pops when something NEW shows up (a new reward, or more of one), once per change, per student, per day
   (remembered on this computer: localStorage). Page-only: no saves, no extra reads. */
import { gshowTodo, gsBeaten } from "./gshow.js?v=20261130zn";
import { esc, battleOn, nextAttack, bossState, seasonOf } from "./game.js?v=20261130zn";
import { azToday } from "./collect.js?v=20261130zn";
import { steps } from "./checklist.js?v=20261130zn";
import { artConfetti } from "./confetti.js?v=20261130zn";

// the Checklist steps that are rewards (not chores), and the words for each
const KINDS = {
  eggs: "Egg hatch", revenge: "Turducken energy", heist: "Grinch-a-Duck energy", brew: "Class event", advent: "Advent door",
  doors: "Presents", vault: "Treasure Vault", pass: "Season Pass", tests: "Guardian battle", tbattle: "Battle Dome", kd: "Axolotl Kingdom" };
let root = null, ctx = {}, shownSig = "", shownList = [];
const keyOf = id => "ck-rw-" + id;
const num = t => { const m = String(t || "").replace(/<[^>]+>/g, "").match(/\d[\d,]*/); return m ? Number(m[0].replace(/,/g, "")) : 1; };
export function rewardsNow(st, cls, students, battles) {
  let L = [];
  try { L = steps(st, cls, students, battles).filter(x => !x.done && KINDS[x.id] && !(x.id === "vault" && !/ready to open/i.test(x.text))); } catch (e) { return []; }
  const out = L.map(x => ({ id: x.id, kind: KINDS[x.id], icon: x.icon, title: x.title, text: x.text, tab: x.tab, n: num(x.text) }));
  try {   // ⚔️ whole-class boss attacks
    if (battleOn(cls) && !(cls.gshow && cls.gshow.on) && !bossState(cls, students).defeated && !(cls.brewSolo || cls.feastSolo)) {
      const atk = nextAttack(st, cls).count;
      if (atk) out.unshift({ id: "boss", kind: "Boss battle", icon: "⚔️", title: "Attack the " + seasonOf(cls).boss + "!", text: atk + " attack" + (atk === 1 ? "" : "s") + " ready for the whole-class battle!", tab: "haunt", n: atk });
    }
  } catch (e) {}
  try {   // 🎄 Grinch-a-Duck Showdown (one-on-one)
    const t = gshowTodo(st, cls); if (t && !t.done) out.unshift({ id: "gshow", kind: "Grinch Showdown", icon: "\u{1F384}", title: gsBeaten(st, cls) ? "Rescue presents for the class!" : "Battle your Grinch-a-Duck!", text: t.text, tab: "check", n: num(t.text) });
  } catch (e) {}

  return out;
}
const sigOf = L => L.map(x => x.id + ":" + x.n).sort().join("|");
function seen(id) { try { const v = JSON.parse(localStorage.getItem(keyOf(id)) || "null"); return v && v.d === azToday() ? v.s : ""; } catch (e) { return ""; } }
function remember(id, s) { try { localStorage.setItem(keyOf(id), JSON.stringify({ d: azToday(), s })); } catch (e) {} }
// is anything in L new compared with what they already saw today?
function hasNew(L, old) {
  const was = {}; String(old || "").split("|").forEach(p => { const [k, n] = p.split(":"); if (k) was[k] = Number(n) || 0; });
  return L.some(x => !(x.id in was) || x.n > was[x.id]);
}
function close(save) {
  if (save && ctx.st) remember(ctx.st.id, shownSig);
  if (root) root.remove(); root = null; document.body.classList.remove("rwon");
}
const K = "assets/keep/", U = "assets/ui/ck/";
function draw(L) {
  root = document.createElement("div"); root.id = "rwroot"; root.setAttribute("role", "dialog"); root.setAttribute("aria-label", "Reward time");
  root.innerHTML = '<div class="rwconf">' + artConfetti(60, true) + '</div>' +
    '<div class="rwbox"><div class="rwburst" style="background-image:url(' + K + 'bar-shout-bg.webp)"></div>' +
    '<img class="rwcrest" src="' + K + 'bar-shout-crest.webp" alt="">' +
    '<h1 class="rwtitle"><span>REWARD</span><span>TIME!</span></h1>' +
    '<p class="rwsub"><img src="' + U + 'twinkle.webp" alt="">Look what you earned!<img src="' + U + 'twinkle.webp" alt=""></p>' +
    '<div class="rwlist">' + L.map((x, i) => '<div class="rwitem" style="animation-delay:' + (0.55 + i * 0.13).toFixed(2) + 's"><span class="rwic">' + x.icon + "</span>" +
      '<span class="rwtxt"><small>' + esc(x.kind) + "</small><b>" + esc(x.title) + "</b><i>" + String(x.text).replace(/<(?!\/?b>)[^>]+>/g, "") + "</i></span>" +
      '<button class="rwgo" data-rwgo="' + x.id + '" aria-label="Go"><img src="' + U + 'go-sign.webp" alt=""><span>GO!</span></button></div>').join("") + "</div>" +
    '<button class="rwlater" data-rwgo="later">Maybe later</button></div>';
  document.body.appendChild(root); document.body.classList.add("rwon");
}
// called from every student page render. c = { st, cls, students, battles, busy, go(item) }
export function rewardSync(c) {
  ctx = c || {};
  const st = ctx.st;
  if (!st || !ctx.cls || ctx.busy) { if (root && !st) close(false); return; }
  if (root) return;   // already showing
  if (document.querySelector("#shroot,#nwroot,#wsroot,#sdroot,#rvroot,#hsroot,#gsroot .rvover,.prizeover")) return;   // the class is looking at something together, or another pop-up is up
  const L = rewardsNow(st, ctx.cls, ctx.students, ctx.battles); if (!L.length) return;
  const sig = sigOf(L); if (!hasNew(L, seen(st.id))) return;
  shownSig = sig; shownList = L; draw(L);
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const b = ev.target.closest && ev.target.closest("[data-rwgo]"); if (!b || !root) return;
  const id = b.dataset.rwgo, item = shownList.find(x => x.id === id);
  close(true);
  if (id === "later" || !item) return;
  if (ctx.go) { const go = ctx.go; setTimeout(() => go(item), 0); }   // after this click has finished
});
