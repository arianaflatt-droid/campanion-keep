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
  slam: fb(IA + k + "-title.webp", "assets/bracket/banner.webp", "cislamimg"), word, today: "ONE WINNER!" });
Object.assign(INTROS, {
  "inc-survivor": incI("survivor", "assets/volcano/bg.webp", "assets/bracket/host.webp", "", ["WELCOME TO THE ISLAND…", "This week's challenge: only the strongest survive!"], "WHO WILL SURVIVE?", ["120 XP + RINGS EVERY DAY", "Miss a day and you're voted off!"], "SURVIVOR"),
  "inc-pb": incI("pb", "assets/wcup/wc-bg.webp", "assets/wcup/jp-announcer.webp", "", ["ON YOUR MARKS…", "This week you race YOURSELF!"], "BEAT YOUR BEST!", ["YOUR BIGGEST JUMP WINS", "Compared to YOUR usual week"], "PERSONAL BEST"),
  "inc-bounty": incI("bounty", "assets/dig/bg.webp", "assets/bracket/host.webp", "", ["WANTED: HEROES!", "New missions every single day!"], "BOUNTY TIME!", ["FINISH MISSIONS, EARN POINTS", "Most points by Friday wins"], "BOUNTY BOARD"),
  "inc-king": incI("king", "assets/bracket/bg-stage.webp", "assets/wcup/jp-announcer.webp", "", ["HEAR YE, HEAR YE…", "A new King rises every day!"], "LONG LIVE THE KING!", ["MOST XP TAKES THE CROWN", "Hold it on Friday to win!"], "DETHRONE THE KING")
});
export const hasIntro = k => !!INTROS[k];
export function introHTML(k) {
  const I = INTROS[k]; if (!I) return "";
  return '<div class="cintro ' + I.cls + '" role="presentation"><div class="dcishot sh1">' + I.s1 + '</div><div class="dcishot sh2">' + I.s2 + "</div>" +
    '<div class="dcishot sh3"><i class="dcirays"></i><span class="dcislam">' + I.slam + "<b" + (I.word.length > 11 ? ' class="long"' : "") + ">" + I.word + '</b></span><em class="dcitoday">' + I.today + '</em><i class="dciflash"></i></div><i class="dcibars"></i>' +
    '<button class="ciskip" type="button">Skip ⏭</button></div>';
}
// ▶ plays the intro for step k once per `key` on this computer (key = the Morning/Afternoon run + step)
let cur = null;
export function playIntro(k, key) {
  if (!INTROS[k] || typeof document === "undefined") return;
  const id = "ck-intro:" + key;
  try { if (localStorage.getItem(id)) return; localStorage.setItem(id, "1"); } catch (e) { if (cur && cur.dataset.key === key) return; }
  if (cur) cur.remove();
  const t = document.createElement("template"); t.innerHTML = introHTML(k);
  const el = t.content.firstElementChild; el.dataset.key = key; cur = el;
  const done = () => { if (el.isConnected) el.remove(); if (cur === el) cur = null; };
  el.addEventListener("click", () => { el.classList.add("out"); setTimeout(done, 350); });
  document.body.appendChild(el);
  setTimeout(done, 9200);
}
