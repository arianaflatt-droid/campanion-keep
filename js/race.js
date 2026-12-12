/* ---------- 🌍 Race Around the World (Weekly Incentive, Dec 10, Ms. Ariana) ----------
   Every day (weekends too) is a leg in a new country: Mon Japan, Tue Egypt, Wed Brazil, Thu France, Fri Australia, Sat Iceland, Sun Kenya.
   ① Route Info (any time that day): open the clue and pick the right landmark card → +1
   ② Roadblock (unlocks at 60 XP): the country's mini game, 3 tries a day, the best try counts → +1 to +3
   ③ Detour (unlocks at 90 XP): pick Brain Power (40 Math) or Word Power (40 Reading or Language) → +1 when it's done
   ④ Pit Stop: 120 XP + ALL rings → +3 and the country's passport stamp. Full by lunch (Express) → +2 more.
   The Vault = a Fast Forward (+3). 600 XP for the week; the 2 racers with the most points win.
   Student save: race = { wk, d: { date: { ri: 1, rb: best points, rs: best score, t: tries, dt: "m" | "r" } } } (one small save per action).
   Pictures live in assets/incentive/race-*.webp; until they're uploaded every picture falls back to an emoji. */
const RA = "assets/incentive/race-";
export const RACE_CT = [
  { k: "japan", n: "Japan", f: "\u{1F1EF}\u{1F1F5}", lm: "\u{1F5FB}", g: "sushi", gn: "Sushi Stack", clue: "Find the land of cherry blossoms and a snowy mountain called Fuji!" },
  { k: "egypt", n: "Egypt", f: "\u{1F1EA}\u{1F1EC}", lm: "\u{1F3DC}️", g: "pyramid", gn: "Pyramid Puzzle", clue: "Find the land of the great pyramids in the golden desert!" },
  { k: "brazil", n: "Brazil", f: "\u{1F1E7}\u{1F1F7}", lm: "⚽", g: "penalty", gn: "Penalty Kick", clue: "Find the land of soccer, sunny beaches and colorful parrots!" },
  { k: "france", n: "France", f: "\u{1F1EB}\u{1F1F7}", lm: "\u{1F5FC}", g: "climb", gn: "Tower Climb", clue: "Find the land of croissants and a tall iron tower!" },
  { k: "australia", n: "Australia", f: "\u{1F1E6}\u{1F1FA}", lm: "\u{1F998}", g: "hop", gn: "Kangaroo Hop", clue: "Find the land of kangaroos and the red outback!" },
  { k: "iceland", n: "Iceland", f: "\u{1F1EE}\u{1F1F8}", lm: "\u{1F30C}", g: "memory", gn: "Northern Lights Memory", clue: "Find the land of ice, waterfalls and glowing northern lights!" },
  { k: "kenya", n: "Kenya", f: "\u{1F1F0}\u{1F1EA}", lm: "\u{1F418}", g: "safari", gn: "Safari Snapshot", clue: "Find the land of the savanna, elephants and lions!" }
];
export const RACE_MAP = { japan: [84, 30], egypt: [53, 48], brazil: [29, 60], france: [69, 21], australia: [86, 75], iceland: [39, 11], kenya: [61, 64] };   // Dec 11: spots on her world map (race-bg)
export const RB_AT = 60, DT_AT = 90;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export const raceCountry = d => RACE_CT[(new Date(d + "T12:00:00").getDay() + 6) % 7];
// a picture that turns into an emoji until the art is uploaded
export const rimg = (f, emo, cls) => '<img class="' + (cls || "") + '" src="' + RA + f + '.webp" alt="" onerror="var s=document.createElement(\'span\');s.className=\'remo ' + (cls || "") + '\';s.textContent=\'' + emo + '\';this.replaceWith(s)">';
export const raceOf = (st, wk) => { const r = st && st.race; return r && r.wk === wk ? r : { wk, d: {} }; };
export const raceDay = (st, wk, d) => (raceOf(st, wk).d || {})[d] || {};
// points for one student for one day (H = helpers from incentive.js)
export function racePoints(st, cls, students, wk, d, H) {
  const r = raceDay(st, wk, d), sub = ((((st.xpHist || {})[d]) || {}).sub) || {}, full = H.fullOn(students, cls, d).has(st.id), h = ((st.xpHist || {})[d]) || {};
  const dtDone = r.dt === "m" ? (Number(sub.m) || 0) >= 40 : r.dt === "r" ? Math.max(Number(sub.r) || 0, Number(sub.l) || 0) >= 40 : false;
  const express = full && (Number(h.l) || 0) >= ((cls && Number(cls.goal)) || 120);
  return { ri: r.ri ? 1 : 0, rb: Number(r.rb) || 0, dt: dtDone ? 1 : 0, pit: full ? 3 : 0, ex: express ? 2 : 0, full, dtDone, rs: Number(r.rs) || 0, tries: Number(r.t) || 0, pick: r.dt || "" };
}
export const raceSum = p => p.ri + p.rb + p.dt + p.pit + p.ex;

/* ---------- 🗺️ Route Info: pick the right landmark card ---------- */
export function routeCards(sid, d) {
  const C = raceCountry(d), others = RACE_CT.filter(x => x.k !== C.k), a = others[hash(sid + d + "a") % others.length], rest = others.filter(x => x !== a), b = rest[hash(sid + d + "b") % rest.length];
  const L = [C, a, b]; const sh = hash(sid + d + "s") % 3; return L.slice(sh).concat(L.slice(0, sh));
}

/* ---------- 🎮 the Roadblock mini games (full screen, about 20–60 seconds) ---------- */
let G = null;
const PTS = { sushi: [6, 9], pyramid: [2, 3], penalty: [2, 4], climb: [5, 9], hop: [6, 10], memory: [2, 3], safari: [7, 12] };
export const rbPoints = (g, s) => { const t = PTS[g] || [1, 2]; return s >= t[1] ? 3 : s >= t[0] ? 2 : 1; };
export function raceGame(C, onDone) {
  if (G) return; const root = document.createElement("div"); root.id = "rcgame"; root.className = "rcg rcg-" + C.g; document.body.appendChild(root);
  root.innerHTML = '<div class="rcgbg" style="background-image:url(' + RA + C.k + '-bg.webp)"></div><div class="rcghud"><span class="rcgt">' + C.f + " " + C.n + ": <b>" + C.gn + '</b></span><span class="rcgs">Score: <b id="rcgS">0</b></span><span class="rcgtime" id="rcgT"></span><button class="rcgx" data-rcg="quit">✕</button></div><div class="rcgstage" id="rcgStage"></div><div class="rcgmsg" id="rcgMsg"></div>';
  const stage = root.querySelector("#rcgStage"); let score = 0, ended = false; const timers = [];
  const api = { stage, set: n => { score = n; const e = root.querySelector("#rcgS"); if (e) e.textContent = n; }, get: () => score,
    every: (f, ms) => { const t = setInterval(f, ms); timers.push(() => clearInterval(t)); return t; }, later: (f, ms) => { const t = setTimeout(f, ms); timers.push(() => clearTimeout(t)); return t; },
    raf: f => { let on = true; const loop = ts => { if (!on) return; f(ts); requestAnimationFrame(loop); }; requestAnimationFrame(loop); timers.push(() => { on = false; }); },
    clock: (sec, f) => { let left = sec; const T = root.querySelector("#rcgT"); T.textContent = left + "s"; api.every(() => { left--; T.textContent = Math.max(0, left) + "s"; if (left <= 0) f(); }, 1000); },
    end: s => { if (ended) return; ended = true; if (s != null) score = s; timers.forEach(f => f()); const pts = rbPoints(C.g, score);
      root.querySelector("#rcgMsg").innerHTML = '<div class="rcgend"><b>' + (pts === 3 ? "\u{1F31F} AMAZING!" : pts === 2 ? "\u{1F389} Great job!" : "\u{1F44D} Nice try!") + "</b><span>Score: " + score + " · Roadblock points: <b>+" + pts + '</b></span><button class="btn gold" data-rcg="done">Back to the race</button></div>';
      G.res = { s: score, pts }; } };
  G = { root, api, timers, res: null, onDone };
  root.addEventListener("click", e => { const b = e.target.closest("[data-rcg]"); if (!b) return; if (b.dataset.rcg === "quit" && !ended) api.end(); else if (b.dataset.rcg === "done" || b.dataset.rcg === "quit") close(); });
  (GAMES[C.g] || GAMES.safari)(api, C);
}
function close() { if (!G) return; const g = G; G = null; g.timers.forEach(f => f()); g.root.remove(); if (g.res && g.onDone) g.onDone(g.res); }
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const tap = (node, f) => node.addEventListener("pointerdown", e => { e.preventDefault(); f(e); });
const GAMES = {
  // 🍣 drop the sliding sushi onto the stack (10 drops)
  sushi(api) { const S = api.stage; S.innerHTML = '<div class="sushiplate">' + rimg("plate", "\u{1F371}", "sp") + '</div><div class="sushistack" id="sStack"></div><div class="sushimove" id="sMove"></div><p class="rcghelp">Tap to drop the sushi on the stack!</p>';
    const kinds = [["sushi1", "\u{1F363}"], ["sushi2", "\u{1F359}"], ["sushi3", "\u{1F95A}"]], stack = [], mv = S.querySelector("#sMove"), st = S.querySelector("#sStack"); let x = 10, dir = 1, sp = 0.9, drops = 0, top = 50, cur = 0;
    const draw = () => { mv.innerHTML = rimg(kinds[cur][0], kinds[cur][1], "spc"); };
    draw(); api.raf(() => { x += dir * sp; if (x > 85 || x < 15) dir *= -1; mv.style.left = x + "%"; });
    tap(S, () => { if (drops >= 10) return; drops++; const ok = Math.abs(x - top) < 13; if (ok) { stack.push([x, cur]); top = x; api.set(stack.length); const p = el("div", "spl", rimg(kinds[cur][0], kinds[cur][1], "spc")); p.style.left = x + "%"; p.style.bottom = (14 + Math.min(stack.length - 1, 7) * 7) + "%"; st.appendChild(p);
        if (stack.length > 8) st.firstChild.remove(), [...st.children].forEach((c, i) => { c.style.bottom = (14 + i * 7) + "%"; }); }
      else { const f = el("div", "spl fall", rimg(kinds[cur][0], kinds[cur][1], "spc")); f.style.left = x + "%"; f.style.bottom = "60%"; S.appendChild(f); api.later(() => f.remove(), 800); }
      cur = (cur + 1) % 3; sp = Math.min(2.4, sp + 0.15); draw(); if (drops >= 10) api.later(() => api.end(stack.length), 700); }); },
  // 🔺 3×3 sliding puzzle of the Egypt picture (90 seconds)
  pyramid(api, C) { const S = api.stage; let b = [0, 1, 2, 3, 4, 5, 6, 7, 8], e = 8, t0 = Date.now(); const nb = i => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter(j => j >= 0 && j < 9);
    for (let k = 0; k < 60; k++) { const N = nb(e), j = N[Math.floor(Math.random() * N.length)]; [b[e], b[j]] = [b[j], b[e]]; e = j; }
    const draw = () => { S.innerHTML = '<div class="pzl">' + b.map((v, i) => v === 8 ? '<i class="pzt blank"></i>' : '<button class="pzt" data-i="' + i + '" style="background-image:url(' + RA + C.k + "-bg.webp);background-position:" + (v % 3) * 50 + "% " + Math.floor(v / 3) * 50 + '%"><b>' + (v + 1) + "</b></button>").join("") + '</div><p class="rcghelp">Slide the tiles to put the picture (1 to 8) back in order!</p>'; };
    draw(); api.clock(90, () => api.end(1));
    S.addEventListener("click", ev => { const t = ev.target.closest(".pzt[data-i]"); if (!t) return; const i = Number(t.dataset.i); if (!nb(e).includes(i)) return; [b[e], b[i]] = [b[i], b[e]]; e = i; draw();
      if (b.every((v, k) => v === k)) api.end((Date.now() - t0) / 1000 < 45 ? 3 : 2); }); },
  // ⚽ aim moves, goalie moves: tap to shoot (5 shots)
  penalty(api) { const S = api.stage; S.innerHTML = '<div class="pkgoal">' + rimg("goal", "\u{1F945}", "pkg") + '<div class="pkkeeper" id="pkK">' + rimg("goalie", "\u{1F9E4}", "pkk") + '</div><i class="pkaim" id="pkA"></i></div><div class="pkball" id="pkB">' + rimg("ball", "⚽", "pkb") + '</div><p class="rcghelp">Tap when the target is away from the goalie!</p>';
    const K = S.querySelector("#pkK"), Am = S.querySelector("#pkA"), B = S.querySelector("#pkB"); let t = 0, kx = 50, ax = 50, shots = 0, goals = 0, busy = false;
    api.raf(() => { t += 0.016; kx = 50 + Math.sin(t * 1.7) * 32; ax = 50 + Math.sin(t * 2.9 + 1) * 40; K.style.left = kx + "%"; Am.style.left = ax + "%"; });
    tap(S, () => { if (busy || shots >= 5) return; busy = true; shots++; const goal = Math.abs(ax - kx) > 14; B.style.left = ax + "%"; B.classList.add("fly");
      api.later(() => { if (goal) goals++; api.set(goals); B.classList.remove("fly"); B.style.left = "50%"; const m = el("b", "pkmsg " + (goal ? "ok" : "no"), goal ? "GOAL!" : "SAVED!"); S.appendChild(m); api.later(() => m.remove(), 700); busy = false; if (shots >= 5) api.later(() => api.end(goals), 800); }, 600); }); },
  // 🗼 tap when the ring meets the circle (12 beats)
  climb(api) { const S = api.stage; S.innerHTML = '<div class="clwrap"><div class="cltower">\u{1F5FC}</div><div class="climber" id="clM">\u{1F9D7}</div></div><div class="clbeat"><i class="cltarget"></i><i class="clring" id="clR"></i></div><p class="rcghelp">Tap when the ring touches the circle!</p>';
    const R = S.querySelector("#clR"), M = S.querySelector("#clM"); let beat = 0, hits = 0, t0 = performance.now(), tapped = false; const P = 1300;
    api.raf(ts => { const ph = ((ts - t0) % P) / P; R.style.transform = "translate(-50%,-50%) scale(" + (2.6 - ph * 2.2).toFixed(3) + ")"; const n = Math.floor((ts - t0) / P); if (n > beat) { beat = n; tapped = false; if (beat >= 12) api.end(hits); } });
    tap(S, () => { if (tapped) return; tapped = true; const ph = ((performance.now() - t0) % P) / P, sc = 2.6 - ph * 2.2, ok = Math.abs(sc - 1) < 0.25; if (ok) { hits++; api.set(hits); M.style.bottom = Math.min(85, hits * 7) + "%"; }
      const m = el("b", "pkmsg " + (ok ? "ok" : "no"), ok ? "NICE!" : "OOPS"); S.appendChild(m); api.later(() => m.remove(), 500); }); },
  // 🦘 tap to jump over logs and bushes (25 seconds)
  hop(api) { const S = api.stage; S.innerHTML = '<div class="hopg"><div class="hoproo" id="hR">' + rimg("roo", "\u{1F998}", "hrr") + '</div><div id="hO"></div><i class="hopground"></i></div><p class="rcghelp">Tap to hop!</p>';
    const R = S.querySelector("#hR"), O = S.querySelector("#hO"); let y = 0, vy = 0, obs = [], cleared = 0, next = 60, t = 0, hurt = 0;
    tap(S, () => { if (y <= 0.01) vy = 2.6; });
    api.raf(() => { t++; vy -= 0.12; y = Math.max(0, y + vy); if (y === 0) vy = 0; R.style.bottom = (18 + y * 10) + "%";
      if (--next <= 0) { const o = el("div", "hopob", Math.random() < 0.5 ? rimg("hop-log", "\u{1FAB5}", "hob") : rimg("hop-bush", "\u{1F33F}", "hob")); o._x = 100; O.appendChild(o); obs.push(o); next = 55 + Math.floor(Math.random() * 45); }
      obs.forEach(o => { o._x -= 0.9 + Math.min(0.8, t / 2500); o.style.left = o._x + "%"; if (!o._d && o._x < 22 && o._x > 8) { if (y < 1.2) { o._d = 1; hurt++; R.classList.add("hurt"); api.later(() => R.classList.remove("hurt"), 300); } } if (!o._c && o._x < 8) { o._c = 1; if (!o._d) { cleared++; api.set(cleared); } } });
      obs = obs.filter(o => { if (o._x < -10) { o.remove(); return false; } return true; }); });
    api.clock(25, () => api.end(cleared)); },
  // 🌌 match the 6 pairs (60 seconds)
  memory(api) { const S = api.stage; const F = [["card1", "\u{1F427}"], ["card2", "\u{1F30A}"], ["card3", "\u{1F30B}"], ["card4", "♨️"], ["card5", "\u{1F30C}"], ["card6", "\u{1F433}"]];
    const deck = F.concat(F).map((c, i) => ({ c, i, r: Math.random() })).sort((a, b) => a.r - b.r); let open = [], done = 0, tries = 0, lock = false;
    S.innerHTML = '<div class="memg">' + deck.map((d, i) => '<button class="memc" data-i="' + i + '"><span class="mb">' + rimg("card-back", "✨", "mimg") + '</span><span class="mf">' + rimg(d.c[0], d.c[1], "mimg") + "</span></button>").join("") + '</div><p class="rcghelp">Find the matching pairs!</p>';
    api.clock(60, () => api.end(done === 6 ? (tries <= 10 ? 3 : 2) : 1));
    S.addEventListener("click", ev => { const b = ev.target.closest(".memc"); if (!b || lock || b.classList.contains("up")) return; b.classList.add("up"); open.push(b);
      if (open.length === 2) { tries++; const [a, c] = open; if (deck[a.dataset.i].c === deck[c.dataset.i].c) { open = []; done++; api.set(done); if (done === 6) api.later(() => api.end(tries <= 10 ? 3 : 2), 500); }
        else { lock = true; api.later(() => { a.classList.remove("up"); c.classList.remove("up"); open = []; lock = false; }, 700); } } }); },
  // 📸 tap the animals before they hide (20 seconds)
  safari(api) { const S = api.stage; const A = [["safari-lion", "\u{1F981}"], ["safari-elephant", "\u{1F418}"], ["safari-giraffe", "\u{1F992}"], ["safari-zebra", "\u{1F993}"], ["safari-rhino", "\u{1F98F}"]];
    S.innerHTML = '<div class="safg">' + [0, 1, 2, 3, 4, 5].map(i => '<div class="safh" data-h="' + i + '"><div class="safa"></div>' + rimg("safari-bush", "\u{1F33F}", "safb") + "</div>").join("") + '</div><p class="rcghelp">Snap a photo: tap the animals!</p>';
    let snaps = 0; const H = [...S.querySelectorAll(".safh")];
    api.every(() => { const h = H[Math.floor(Math.random() * H.length)]; if (h.classList.contains("up")) return; const a = A[Math.floor(Math.random() * A.length)]; h.querySelector(".safa").innerHTML = rimg(a[0], a[1], "safi"); h.classList.add("up"); api.later(() => h.classList.remove("up", "got"), 950); }, 650);
    S.addEventListener("pointerdown", ev => { const h = ev.target.closest(".safh.up"); if (!h || h.classList.contains("got")) return; h.classList.add("got"); snaps++; api.set(snaps); const f = el("i", "safflash"); S.appendChild(f); api.later(() => f.remove(), 250); });
    api.clock(20, () => api.end(snaps)); }
};
