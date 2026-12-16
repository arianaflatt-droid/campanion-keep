/* ---------- 🎬 Big-screen intros (Dec 3, Ms. Ariana) ----------
   The same movie-style intro the Daily Challenges have (movie bars, 2 quick shots, a title slam), for the other
   Morning / Afternoon steps: Winter Cup, Fashion vote and Bracket Battle.
   These screens re-draw while votes and XP come in, so the intro is NOT part of their HTML: it is its own layer on
   top of the page (outside #app), plays once per step on this projector, then fades away and leaves the live screen.
   Tap it (or "Skip") to skip. Nothing is saved to Firebase. */
const im = (src, cl, st) => '<img class="' + cl + '" src="' + src + '" alt=""' + (st ? ' style="' + st + '"' : "") + ">";
const cap = (t, sub) => '<div class="dcicap"><b>' + t + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</div>";
const bg = src => '<div class="dcibg" style="background-image:url(' + src + ')"></div>';
const snow = () => '<div class="cisnow">' + Array.from({ length: 34 }, (_, i) => '<i style="left:' + ((i * 29.3) % 100).toFixed(1) + "%;animation-delay:-" + ((i * 0.37) % 3).toFixed(2) + "s;--s:" + (6 + (i * 7) % 12) + 'px"></i>').join("") + "</div>";
const spots = () => '<div class="cispots"><i class="l"></i><i class="r"></i></div>';
const hearts = () => '<div class="cihearts">' + Array.from({ length: 14 }, (_, i) => '<i style="left:' + (6 + (i * 13.7) % 88).toFixed(1) + "%;animation-delay:" + (3.2 + (i * 0.17) % 2.2).toFixed(2) + 's">' + ["\u{1F496}", "✨", "\u{1F497}", "\u{1F31F}"][i % 4] + "</i>").join("") + "</div>";
const zap = () => '<div class="cizap">' + Array.from({ length: 10 }, (_, i) => '<i style="--a:' + (i * 36) + 'deg"></i>').join("") + "</div>";

const INTROS = {
  wcup: {
    cls: "ci-wcup",
    s1: bg("assets/wcup/wc-bg.webp") + snow() + im("assets/wcup/jp-announcer.webp", "cia slidel") + cap("LIVE FROM THE ICE…", "The Winter Class Cup is ON!"),
    s2: bg("assets/wcup/wc-bg.webp") + snow() + im("assets/wcup/wc-trophy.webp", "cia trophy") + im("assets/wcup/wc-vs.webp", "cia vs") + '<b class="dcisay">WHO WINS?!</b>' + cap("TODAY’S MATCH!", "Every XP you earn counts for our class"),
    slam: im("assets/wcup/wc-title.webp", "cislamimg"), word: "WINTER CUP", today: "MATCH UPDATE!"
  },
  bracket: {
    cls: "ci-bracket",
    s1: bg("assets/bracket/bg-stage.webp") + spots() + im("assets/bracket/host.webp", "cia slidel") + cap("LADIES AND GENTLEMEN…", "It’s time for a Bracket Battle!"),
    s2: bg("assets/bracket/bg-stage.webp") + zap() + im("assets/bracket/vs.webp", "cia vs big") + '<b class="dcisay">HEAD TO HEAD!</b>' + cap("YOUR ANSWERS FACE OFF!", "The class votes one matchup at a time"),
    slam: im("assets/bracket/banner.webp", "cislamimg"), word: "BRACKET BATTLE", today: "LET’S BATTLE!"
  },
  fsvote: {
    cls: "ci-fsvote",
    s1: bg("assets/fashion/studio-bg.webp") + spots() + im("assets/fashion/designer-duck.webp", "cia walk") + cap("THE RUNWAY IS READY…", "This week’s looks are in!"),
    s2: bg("assets/fashion/studio-bg.webp") + hearts() + im("assets/fashion/designer-duck-cheer.webp", "cia cheer") + '<b class="dcisay">FABULOUS!</b>' + cap("WHO WILL BE CHAMP?", "Pick your favorite look"),
    slam: im("assets/bracket/banner.webp", "cislamimg pink"), word: "FASHION VOTE", today: "VOTING IS OPEN!"
  }
};
/* 🏆 Dec 7 (Ms. Ariana): the Weekly Incentive opens with its own cutscene the first time each week (its rules step).
   Each one uses the incentive art once it's uploaded (assets/incentive/), with Keep art standing in until then. */
const IA = "assets/incentive/";
const fb = (src, alt, cl, st) => '<img class="' + cl + '" src="' + src + '" alt="" onerror="this.onerror=null;this.src=\'' + alt + '\'"' + (st ? ' style="' + st + '"' : "") + ">";
const bgf = (k, alt) => '<div class="dcibg" style="background-image:url(' + IA + k + '-bg.webp),url(' + alt + ')"></div>';
const confetti = () => '<div class="cihearts">' + Array.from({ length: 16 }, (_, i) => '<i style="left:' + (5 + (i * 11.3) % 90).toFixed(1) + "%;animation-delay:" + (3.2 + (i * 0.15) % 2).toFixed(2) + 's">' + ["\u{1F31F}", "✨", "\u{1F3C6}", "\u{1F389}"][i % 4] + "</i>").join("") + "</div>";
const incI = (k, alt, host, sayA, capA, say2, cap2, word) => ({
  cls: "ci-inc ci-inc-" + k,
  s1: bgf(k, alt) + spots() + im(host, "cia slidel") + cap(capA[0], capA[1]),
  s2: bgf(k, alt) + confetti() + fb(IA + "trophy.webp", "assets/bracket/trophy.webp", "cia trophy") + '<b class="dcisay">' + say2 + "</b>" + cap(cap2[0], cap2[1]),
  slam: fb(IA + k + "-title.webp", "assets/bracket/banner.webp", "cislamimg"), word, today: "TWO WINNERS!" });
Object.assign(INTROS, {
  "inc-survivor": incI("survivor", "assets/volcano/bg.webp", "assets/bracket/host.webp", "", ["WELCOME TO THE ISLAND…", "This week's challenge: only the strongest survive!"], "WHO WILL SURVIVE?", ["120 XP + RINGS EVERY DAY", "Miss a day and you're voted off!"], "SURVIVOR"),
  "inc-pb": incI("pb", "assets/wcup/wc-bg.webp", "assets/wcup/jp-announcer.webp", "", ["ON YOUR MARKS…", "This week you race YOURSELF!"], "BEAT YOUR BEST!", ["YOUR BIGGEST JUMP WINS", "Compared to YOUR usual week"], "PERSONAL BEST"),
  "inc-bounty": incI("bounty", "assets/dig/bg.webp", "assets/bracket/host.webp", "", ["WANTED: HEROES!", "New missions every single day!"], "BOUNTY TIME!", ["FINISH MISSIONS, EARN POINTS", "2 winners next Monday!"], "BOUNTY BOARD"),
  "inc-king": incI("king", "assets/bracket/bg-stage.webp", "assets/wcup/jp-announcer.webp", "", ["HEAR YE, HEAR YE…", "A new King rises every day!"], "LONG LIVE THE KING!", ["MOST XP TAKES THE CROWN", "2 winners next Monday!"], "DETHRONE THE KING")
});
/* ⚔️ Dec 14 (Ms. Ariana): the Monday Class Games each open with their own cutscene on the projector the first time the block runs.
   An entry can be a function of today's game (T = { k, boss, cs }) so Boss Raid shows that day's boss and the Escape Room its room. */
const MA = "assets/monday/";
Object.assign(INTROS, {
  "mg-raid": T => ({ cls: "ci-mg ci-mg-raid",
    s1: bg(MA + "raid-bg.webp") + spots() + (T && T.boss && T.boss.img ? im(T.boss.img, "cia slidel cimgboss") : im(MA + "raid-hit.webp", "cia slidel")) + cap("A BOSS APPEARS…", ((T && T.boss && T.boss.name) || "The boss") + " wants a fight!"),
    s2: bg(MA + "raid-bg.webp") + zap() + im(MA + "raid-hit.webp", "cia vs big") + '<b class="dcisay">EVERY XP IS A HIT!</b>' + cap("TEAM UP, CLASS!", "Knock out its health before time runs out"),
    slam: im(MA + "raid-title.webp", "cislamimg"), word: "BOSS RAID", today: "ATTACK!" }),
  "mg-duck": () => ({ cls: "ci-mg ci-mg-duck",
    s1: bg(MA + "duck-bg.webp") + spots() + im(MA + "duck-giant.webp", "cia slidel") + cap("UH OH…", "The GIANT duck wants a tug-of-war!"),
    s2: bg(MA + "duck-bg.webp") + confetti() + im(MA + "duck-flag.webp", "cia vs big") + '<b class="dcisay">PULL!!</b>' + cap("EVERY XP PULLS THE ROPE", "Drag the duck into the mud!"),
    slam: im(MA + "duck-title.webp", "cislamimg"), word: "CLASS vs. THE DUCK", today: "PULL, PULL, PULL!" }),
  "mg-gp": () => ({ cls: "ci-mg ci-mg-gp",
    s1: bg(MA + "gp-bg.webp") + spots() + im(MA + "gp-kart.webp", "cia slidel") + cap("START YOUR ENGINES…", "It’s the Monday Grand Prix!"),
    s2: bg(MA + "gp-bg.webp") + zap() + im(MA + "gp-finish.webp", "cia vs big") + '<b class="dcisay">VROOM!</b>' + cap("EVERY XP MOVES YOUR KART", "Race to the finish line!"),
    slam: im(MA + "gp-title.webp", "cislamimg"), word: "GRAND PRIX", today: "3… 2… 1… GO!" }),
  "mg-esc": T => { const eb = '<div class="dcibg" style="background-image:url(' + MA + "esc-" + ((T && T.cs && T.cs.id) || "candy") + ".webp),url(" + ((T && T.cs && T.cs.alt) || "assets/heist/bg-factory.webp") + ')"></div>'; return { cls: "ci-mg ci-mg-esc",
    s1: eb + spots() + im(MA + "esc-door.webp", "cia slidel") + cap("THE DOOR SLAMS SHUT…", "We’re locked in" + (T && T.cs && T.cs.name ? " " + T.cs.name : "") + "!"),
    s2: eb + zap() + im(MA + "esc-lock.webp", "cia vs big citall") + '<b class="dcisay">CRACK THE CODE!</b>' + cap("EVERY XP OPENS A LOCK", "Solve the riddles, spell the password"),
    slam: im(MA + "esc-title.webp", "cislamimg"), word: "ESCAPE ROOM", today: "ESCAPE!" }; },
  "mg-spirit": () => ({ cls: "ci-mg ci-mg-spirit",
    s1: bg(MA + "spirit-bg.webp") + spots() + im(MA + "spirit-guardian.webp", "cia slidel citall") + cap("SHHH… THE FOREST SPIRIT IS ASLEEP", "It needs our help to wake up!"),
    s2: bg(MA + "spirit-bg.webp") + confetti() + im(MA + "spirit-tree-big.webp", "cia vs big citall") + '<b class="dcisay">GROW THE MAGIC TREE!</b>' + cap("EVERY XP GROWS THE TREE", "Light the lanterns, wake the spirit!"),
    slam: im(MA + "spirit-title.webp", "cislamimg"), word: "SPIRIT FOREST", today: "LET’S GROW!" }),
  "mg-catch": () => ({ cls: "ci-mg ci-mg-catch",
    s1: bg(MA + "catch-bg.webp") + spots() + im(MA + "catch-grass.webp", "cia slidel citall") + cap("SOMETHING IS RUSTLING IN THE GRASS…", "Wild creatures are hiding in the meadow!"),
    s2: bg(MA + "catch-bg.webp") + confetti() + im(MA + "catch-orb.webp", "cia vs big citall") + '<b class="dcisay">CATCH THEM ALL!</b>' + cap("EVERY XP CHARGES A CATCH ORB", "Catch all 8, even the Legendary!"),
    slam: im(MA + "catch-title.webp", "cislamimg"), word: "CREATURE CATCH", today: "LET’S CATCH!" }),
  "mg-defense": () => ({ cls: "ci-mg ci-mg-defense",
    s1: bg(MA + "defense-bg.webp") + spots() + im(MA + "defense-slime.webp", "cia slidel citall") + cap("THE SLIMES ARE MARCHING…", "Straight toward our castle!"),
    s2: bg(MA + "defense-bg.webp") + confetti() + im(MA + "defense-tower.webp", "cia vs big citall") + '<b class="dcisay">BUILD THE TOWERS!</b>' + cap("EVERY XP BUILDS A BONK TOWER", "Bonk the slime king to win!"),
    slam: im(MA + "defense-title.webp", "cislamimg"), word: "CASTLE DEFENSE", today: "LET’S DEFEND!" }),
  "mg-storm": () => ({ cls: "ci-mg ci-mg-storm",
    s1: bg(MA + "storm-bg.webp") + spots() + im(MA + "storm-balloon.webp", "cia slidel citall") + cap("DROPPING IN TO THE ISLAND…", "Everybody jump!"),
    s2: bg(MA + "storm-bg.webp") + confetti() + im(MA + "storm-cloud.webp", "cia vs big citall") + '<b class="dcisay">THE STORM IS COMING!</b>' + cap("EVERY XP BUILDS THE FORT", "Hold back the storm for the VICTORY!"),
    slam: im(MA + "storm-title.webp", "cislamimg"), word: "STORM DROP", today: "LET’S BUILD!" }),
  "mg-ninja": () => ({ cls: "ci-mg ci-mg-ninja",
    s1: bg(MA + "ninja-bg.webp") + spots() + im(MA + "ninja-duck.webp", "cia slidel citall") + cap("WELCOME TO NINJA ACADEMY…", "Our ninja ducks are ready to train!"),
    s2: bg(MA + "ninja-bg.webp") + confetti() + im(MA + "ninja-headband.webp", "cia vs big citall") + '<b class="dcisay">MASTER ALL 5 SKILLS!</b>' + cap("EVERY XP FILLS A TRAINING SCROLL", "Graduate to earn your headbands!"),
    slam: im(MA + "ninja-title.webp", "cislamimg"), word: "NINJA ACADEMY", today: "LET’S TRAIN!" }),
  "mg-build": () => ({ cls: "ci-mg ci-mg-build",
    s1: bg(MA + "build-bg.webp") + spots() + im(MA + "build-robot.webp", "cia slidel citall") + cap("STOMP… STOMP… STOMP…", "A giant robot is coming for our fort!"),
    s2: bg(MA + "build-bg.webp") + confetti() + im(MA + "build-fort-metal.webp", "cia vs big citall") + '<b class="dcisay">BUILD IT STRONGER!</b>' + cap("EVERY XP BUILDS THE FORT", "Wood, then stone, then metal!"),
    slam: im(MA + "build-title.webp", "cislamimg"), word: "BUILD BATTLE", today: "LET’S BUILD!" }),
  "mg-pinata": () => ({ cls: "ci-mg ci-mg-pinata",
    s1: bg(MA + "llama-bg.webp") + spots() + im(MA + "llama-chest.webp", "cia slidel citall") + cap("THE PARTY IS STARTING…", "And the piñata is full of LOOT!"),
    s2: bg(MA + "llama-bg.webp") + confetti() + im(MA + "llama-burst.webp", "cia vs big citall") + '<b class="dcisay">WHACK THE PIÑATA!</b>' + cap("EVERY XP IS A WHACK", "Fill it up to BURST it!"),
    slam: im(MA + "llama-title.webp", "cislamimg"), word: "LOOT PIÑATA", today: "LET’S PARTY!" }),
  "mg-voyage": () => ({ cls: "ci-mg ci-mg-voyage",
    s1: bg(MA + "voyage-bg.webp") + spots() + im(MA + "voyage-ship.webp", "cia slidel citall") + cap("ALL HANDS ON DECK…", "Our duck crew is setting sail!"),
    s2: bg(MA + "voyage-bg.webp") + confetti() + im(MA + "voyage-treasure.webp", "cia vs big citall") + '<b class="dcisay">FIND THE TREASURE!</b>' + cap("EVERY XP FILLS THE SAILS", "Get past every sea monster!"),
    slam: im(MA + "voyage-title.webp", "cislamimg"), word: "GRAND LINE VOYAGE", today: "SET SAIL!" }),
  "mg-hero": () => ({ cls: "ci-mg ci-mg-hero",
    s1: bg(MA + "ha-bg.webp") + spots() + im("assets/incentive/hero-duck1.webp", "cia slidel citall") + cap("WELCOME TO HERO ACADEMY…", "Today is the entrance exam!"),
    s2: bg(MA + "ha-bg.webp") + confetti() + im(MA + "ha-badge.webp", "cia vs big citall") + '<b class="dcisay">PASS ALL 3 TESTS!</b>' + cap("MATH = STRENGTH · READING = SPEED", "Language XP = the flight test!"),
    slam: im(MA + "ha-title.webp", "cislamimg"), word: "HERO ACADEMY", today: "LET’S GO, HEROES!" }),
  "mg-spy": () => ({ cls: "ci-mg ci-mg-spy",
    s1: bg(MA + "spy-bg.webp") + spots() + im(MA + "spy-duck.webp", "cia slidel citall") + cap("AGENTS, YOUR MISSION…", "Sneak into the museum at midnight!"),
    s2: bg(MA + "spy-bg.webp") + zap() + im(MA + "spy-file.webp", "cia vs big citall") + '<b class="dcisay">GRAB THE SECRET FILE!</b>' + cap("EVERY XP MOVES THE MISSION", "Lasers, the safe, then the guard dog!"),
    slam: im(MA + "spy-title.webp", "cislamimg"), word: "SECRET SPY MISSION", today: "MISSION GO!" }),
  "mg-squish": () => ({ cls: "ci-mg ci-mg-squish",
    s1: bg(MA + "squish-bg.webp") + spots() + im("assets/incentive/sl-box.webp", "cia slidel citall") + cap("THE TOY SHOP IS OPEN…", "A stack of blind boxes just arrived!"),
    s2: bg(MA + "squish-bg.webp") + confetti() + im("assets/squishy/box-gold.webp", "cia vs big citall") + '<b class="dcisay">UNBOX THEM ALL!</b>' + cap("EVERY XP OPENS A BOX", "120 XP + rings = a GOLDEN box!"),
    slam: im("assets/squishy/title.webp", "cislamimg"), word: "SQUISHY UNBOXING", today: "LET\u2019S UNBOX!" }),
  "mg-moon": () => ({ cls: "ci-mg ci-mg-moon",
    s1: bg(MA + "moon-bg.webp") + spots() + im(MA + "moon-shadow.webp", "cia slidel citall") + cap("A GRUMPY CLOUD IS HIDING THE MOON…", "The Moon Guardians need our help!"),
    s2: bg(MA + "moon-bg.webp") + confetti() + im(MA + "moon-crystal.webp", "cia vs big citall") + '<b class="dcisay">CHARGE THE CRYSTALS!</b>' + cap("EVERY XP CHARGES A MOON CRYSTAL", "Transform all 5 guardians!"),
    slam: im(MA + "moon-title.webp", "cislamimg"), word: "MOON GUARDIANS", today: "TRANSFORM!" }),
  "mg-park": () => ({ cls: "ci-mg ci-mg-park",
    s1: bg(MA + "park-bg.webp") + spots() + im(MA + "park-teacups.webp", "cia slidel citall") + cap("THE GATES ARE OPENING…", "Welcome to Magic Kingdom Day!"),
    s2: bg(MA + "park-bg.webp") + confetti() + im(MA + "park-coaster.webp", "cia vs big citall") + '<b class="dcisay">POWER UP THE RIDES!</b>' + cap("EVERY XP POWERS A RIDE", "Open them all for the fireworks!"),
    slam: im(MA + "park-title.webp", "cislamimg"), word: "MAGIC KINGDOM", today: "LET’S RIDE!" }),
  "mg-block": () => ({ cls: "ci-mg ci-mg-block",
    s1: bg(MA + "block-bg.webp") + spots() + im(MA + "block-stone.webp", "cia slidel citall") + cap("GRAB YOUR PICKAXE…", "Every XP places a block on our castle!"),
    s2: bg(MA + "block-bg-night.webp") + zap() + im(MA + "block-slime.webp", "cia vs big citall") + '<b class="dcisay">FINISH BEFORE SUNRISE!</b>' + cap("NIGHT FALLS HALFWAY", "Watch out for the slimes!"),
    slam: im(MA + "block-title.webp", "cislamimg"), word: "BLOCK BUILDERS", today: "BUILD!" }),
  "mg-ns": () => ({ cls: "ci-mg ci-mg-ns",
    s1: bg(MA + "ns-bg.webp") + spots() + im(MA + "ns-battery.webp", "cia slidel citall") + cap("IT’S MIDNIGHT AT THE PIZZA PALACE…", "The night shift starts NOW"),
    s2: bg(MA + "ns-bg.webp") + zap() + im(MA + "ns-owl.webp", "cia vs big citall") + '<b class="dcisay">KEEP THE POWER ON!</b>' + cap("EVERY XP RECHARGES IT", "Make it to 6 AM!"),
    slam: im(MA + "ns-title.webp", "cislamimg"), word: "NIGHT SHIFT", today: "6 AM OR BUST!" })
});
export const hasIntro = k => !!INTROS[k];
export function introHTML(k, arg) {
  let I = INTROS[k]; if (typeof I === "function") I = I(arg); if (!I) return "";
  return '<div class="cintro ' + I.cls + '" role="presentation"><div class="dcishot sh1">' + I.s1 + '</div><div class="dcishot sh2">' + I.s2 + "</div>" +
    '<div class="dcishot sh3"><i class="dcirays"></i><span class="dcislam">' + I.slam + "<b" + (I.word.length > 11 ? ' class="long"' : "") + ">" + I.word + '</b></span><em class="dcitoday">' + I.today + '</em><i class="dciflash"></i></div><i class="dcibars"></i>' +
    '<button class="ciskip" type="button">Skip ⏭</button></div>';
}
// ▶ plays the intro for step k once per `key` on this computer (key = the Morning/Afternoon run + step)
let cur = null;
export function playIntro(k, key, arg) {
  if (!INTROS[k] || typeof document === "undefined") return;
  const id = "ck-intro:" + key;
  try { if (localStorage.getItem(id)) return; localStorage.setItem(id, "1"); } catch (e) { if (cur && cur.dataset.key === key) return; }
  if (cur) cur.remove();
  const t = document.createElement("template"); t.innerHTML = introHTML(k, arg);
  const el = t.content.firstElementChild; el.dataset.key = key; cur = el;
  const done = () => { if (el.isConnected) el.remove(); if (cur === el) cur = null; };
  el.addEventListener("click", () => { el.classList.add("out"); setTimeout(done, 350); });
  document.body.appendChild(el);
  setTimeout(done, 9200);
}
