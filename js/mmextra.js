/* ---------- ☀️ Morning / 🌇 Afternoon extras (Nov 30, Ms. Ariana, from her "Agenda" slideshow) ----------
   Morning order: 🎵 Music → 🙋 Warm-up → 🖼️ her slides (one step each) → the normal steps, with 🎬 Videos right after Announcements.
   Afternoon: 🎬 Videos first, then the normal steps.
   • 🎵 Music: her slide (her background picture + words she can change), a ▶ Play button for the song link (opens on her
     computer, so it plays over the projector). Students rate it 1–5 ⭐ on their own screen; the average + votes show live on the
     projector and the console. Saved: cls.mmx.music = { title, song, artist, by, prompt, link, id, bg }; vote on the student: mv = { id, s }.
   • 🙋 Warm-up: a prompt for each weekday (cls.mmx.warm.p[1..5]); students send an emoji + a few words from their screen
     (wa = { id: today, e, t }); every answer pops onto the projector. She can hide any answer (cls.mmx.warmHide[sid] = 1).
   • 🖼️ Slides: any pictures she uploads, each full screen on the projector; a slide can carry a link → students get a "Go to this link"
     pop-up. cls.mmx.slides = [{ id, link, label }]; pictures in the news collection as "mx-<id>" (the music background: "mx-music").
   • 🎬 Videos: links (YouTube, Google Drive or a video file) for the morning and the afternoon, played on the projector only.
     Each video is its own step. Students just get a "Look at the teacher's screen!" pop-up. cls.mmx.vid = { am: [{ id, url, t }], pm: [...] }.
   No new reads: everything is on the class doc / students / news pictures that every screen already watches. */
import { fsVoteDay, fsVoteScreen, fsVoteSync } from "./fashion.js?v=20261218k";
import { wcOn, wcPage } from "./wcup.js?v=20261218k";
import { esc } from "./game.js?v=20261218k";
import { brOn, brScreen, brCard, brStudentSync } from "./bracket.js?v=20261218k";
import { dcToday, dcScreen, dcCard, CHALLENGES, dcClassOn, dcClassName } from "./dchal.js?v=20261218k";   // 🏁 Dec 2: Daily Challenge   // 🏆 Dec 2: Bracket Battle
import { azToday } from "./collect.js?v=20261218a";
import { incOn, incScreen, INC, incKey, incRulesShown, incWinStepOn, incWinScreen, incLastWk, aucLiveOn, aucLiveScreen } from "./incentive.js?v=20261218k";   // 🏆 Dec 7: Weekly Incentive check-in

const WD = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const DEF_WARM = { 1: "Add an emoji for how you’re feeling, or tell us what you’re watching or listening to right now!", 2: "How are you feeling today? Pick an emoji and tell us why!",
  3: "What’s one thing you’re excited about this week?", 4: "If you could have any superpower today, what would it be?", 5: "What’s your plan for the weekend?" };
const EMO = ["\u{1F600}", "\u{1F604}", "\u{1F970}", "\u{1F60E}", "\u{1F929}", "\u{1F973}", "\u{1F634}", "\u{1F62E}", "\u{1F914}", "\u{1F610}", "\u{1F614}", "\u{1F622}", "\u{1F624}", "\u{1F92A}", "\u{1F607}", "\u{1F917}",
  "\u{1F3B5}", "\u{1F3A7}", "\u{1F4FA}", "\u{1F3AE}", "\u{1F4DA}", "⚽", "\u{1F3A8}", "\u{1F355}", "\u{1F436}", "\u{1F431}", "\u{1F984}", "\u{1F525}", "⭐", "❤️"];
export const mx = cls => (cls && cls.mmx) || {};
const music = cls => mx(cls).music || {};
const wdNow = () => { const d = new Date(azToday() + "T12:00:00").getDay(); return d >= 1 && d <= 5 ? d : 1; };
// Nov 30c: "the question is already on my picture" → no typed question anywhere (warm.noText)
export const warmNoText = cls => (mx(cls).warm || {}).noText !== false;   // Nov 30: the question always comes from her background picture (typed prompts removed)
// 🗓️ Nov 30 (Ms. Ariana): each weekday has its own kind of warm-up. Mon emoji or words · Tue Zoom chat · Wed fill in the blank ·
// Thu Zoom chat · Fri one guess. Answers show in a column at the side of the big screen so the background stays clear.
export const WKINDS = { emoji: "\u{1F600} Emoji or words", zoom: "\u{1F4AC} Answer in the Zoom chat", blank: "\u270F\uFE0F Fill in the blank", guess: "\u{1F914} One guess" };
const DEF_KIND = { 1: "emoji", 2: "zoom", 3: "blank", 4: "zoom", 5: "guess" };
// 👀 Nov 30: show the question first, then reveal the answer picture (cls.mmx.warm.rv = the day it was revealed, so it resets every morning)
// 🕐 Nov 30: at 1 pm the Warm-up switches to the NEXT school day (empty answers, that day's kind) so she can set it up; Morning mode running = today
export const warmDay = cls => afterOne() && !(cls && cls.mm && cls.mm.on && cls.mm.k !== "pm") ? nextDay(cls) : azToday();
const warmWd = cls => wdOfIso(warmDay(cls));
export const warmRevealed = cls => ((mx(cls).warm || {}).rv) === warmDay(cls);
export const warmKind = (cls, d) => { d = d || warmWd(cls); return (((mx(cls).warm || {}).k || {})[d]) || DEF_KIND[d] || "emoji"; };
export const warmPrompt = cls => warmNoText(cls) ? "" : ((mx(cls).warm || {}).p || {})[warmWd(cls)] || DEF_WARM[warmWd(cls)];
export const slidesOf = cls => (mx(cls).slides || []).filter(s => s && s.id);
const rawVids = (cls, k) => ((mx(cls).vid || {})[k] || []).filter(v => v && v.url);
// 📅 Nov 30: afternoon videos can be set for each weekday (vid.pm1 … vid.pm5); a day with none uses the every-day list (vid.pm)
export const videosOf = (cls, k) => { if (k === "pm") { const d = rawVids(cls, "pm" + wdNow()); return d.length ? d : rawVids(cls, "pm"); } return rawVids(cls, k); };
export const WEEK_PIC_IDS = [1, 2, 3, 4, 5].flatMap(d => ["wk-q-" + d, "wk-c2-" + d, "wk-c3-" + d, "wk-a-" + d]);
// 🔎 Nov 30: One-guess days show up to 3 clue pictures one at a time (cls.mmx.warm.pi = { d: day, i: 0–2 }), then Reveal shows the 4th (the answer)
const clueIds = d => ["wk-q-" + d, "wk-c2-" + d, "wk-c3-" + d];
const clueList = (cls, pics) => { const d = warmWd(cls); return clueIds(d).map(k => pics && pics[k]).filter(Boolean); };
export const warmPicI = cls => { const p = (mx(cls).warm || {}).pi; return p && p.d === warmDay(cls) ? Number(p.i) || 0 : 0; };
// ✏️ Nov 30: a sentence with a blank for fill-in-the-blank days, typed ahead for each weekday (cls.mmx.warm.s[1..5]); students see it on their screens
export const warmSentence = (cls, d) => String((((mx(cls).warm || {}).s || {})[d || warmWd(cls)]) || "");
const blankHTML = t => esc(t).replace(/_{2,}|\[blank\]/gi, '<span class="mxblank">______</span>');
// ✏️ Dec 2 (Ms. Ariana): a sentence can have 2 (or more) blanks: students get one box per blank, the answer is saved as
// "word / word", and the big screen shows the sentence filled in with their words
const BLANK_RE = /_{2,}|\[blank\]/gi;
export const nBlanks = t => (String(t || "").match(BLANK_RE) || []).length;
const filledHTML = (sent, t) => { const w = String(t || "").split(" / "); let i = 0; return esc(sent).replace(BLANK_RE, () => '<b class="mxfill">' + esc(w[i++] || "___") + "</b>"); };
const boxesHTML = (sent, vals) => { let i = 0; const n = nBlanks(sent), max = Math.max(8, Math.floor(56 / Math.max(1, n)));
  return esc(sent).replace(BLANK_RE, () => { const k = i++; return '<input class="mxwb" data-bi="' + k + '" maxlength="' + max + '" size="8" placeholder="blank ' + (k + 1) + '" value="' + esc((vals || [])[k] || "") + '" autocomplete="off">'; }); };
const warmBg = (cls, pics) => { if (warmKind(cls) === "guess") { const L = clueList(cls, pics); if (L.length) return L[Math.min(warmPicI(cls), L.length - 1)]; } return (pics && pics["wk-q-" + warmWd(cls)]) || ""; };
// 🖼️ Dec 2 (Ms. Ariana): students can't read the week's pictures (teacher-only), so the console copies the picture on the big
// screen right now into news/mx-warm for their screens (one save when it changes). It used to show an old picture there.
export const warmBgNow = (cls, pics) => warmBg(cls, pics);
const warmAns = (cls, pics) => (pics && pics["wk-a-" + warmWd(cls)]) || "";
const nm = s => String(s.name || s.fullName || "?");

/* ---------- the guided steps (modes.js builds the list from this) ---------- */
// 🏆 Dec 7 (Ms. Ariana): a Weekly Incentive check-in in BOTH modes (after the Announcements in the morning, after the Duck Showdown / Winter Cup in the afternoon)
// morning = the rules; afternoon = the check-in (plus the rules when this week's morning didn't show them yet, like a mid-week start)
const incStep = (cls, k) => { const v = k === "am" ? (incRulesShown(cls, "am") ? "check" : "rules") : (incRulesShown(cls, "pm") ? "check" : "both"), N = (INC[incKey(cls)] || {}).name || "this week\u2019s incentive";
  return { k: "inc", v, ic: (INC[incKey(cls)] || {}).ic || "\u{1F3C6}", t: v === "rules" ? "Incentive rules" : "Incentive check-in", tab: "inc", card: "incCard",
    tip: v === "rules" ? "The rules for " + N + " are on the student screen. Read them together!" : v === "both" ? "The rules for " + N + " (first time this week) and the standings are on the student screen." : "How everyone is doing in " + N + ". On Friday, reveal the winner from the card." }; };
function addInc(cls, out, after) { if (!incOn(cls)) return out; let i = -1; after.forEach(k => { const j = out.map(x => x.k).lastIndexOf(k); if (j > i) i = j; }); out.splice(i >= 0 ? i + 1 : Math.min(out.length, 2), 0, incStep(cls, out.k)); return out; }
export function extraSteps(cls, k, base) { const o = extraSteps0(cls, k, base); o.k = k; const out = addInc(cls, o, k === "pm" ? ["dchal", "wcup", "news"] : ["news", "wcup"]);
  if (k === "am" && incWinStepOn(cls)) { const N = (INC[incKey(cls, incLastWk(cls))] || {}).name || "last week\u2019s incentive", W = { k: "incwin", ic: "\u{1F3C6}", t: "Last week\u2019s winners", tab: "inc", card: "incCard",
      tip: "Who won " + N + "? Press \u{1F389} Reveal on the Weekly Incentive card: the winners pop up on every screen. Then Next for this week\u2019s rules." };
    let i = out.findIndex(x => x.k === "inc"); if (i < 0) { i = Math.max(out.map(x => x.k).lastIndexOf("news"), out.map(x => x.k).lastIndexOf("wcup")) + 1; if (i <= 0) i = Math.min(out.length, 2); } out.splice(i, 0, W); }
  // 🔨 Dec 17 (Ms. Ariana): the LIVE auction the Monday after an Auction House week, right after Music and Warm-up
  if (k === "am" && aucLiveOn(cls)) { const wi = out.map(x => x.k).lastIndexOf("warm"); out.splice(wi >= 0 ? wi + 1 : 0, 0, { k: "auclive", ic: "\u{1F528}", t: "Live auction", tab: "inc", card: "incCard",
      tip: "Start the live auction on the Weekly Incentive card, then for each prize: Open bidding \u2192 SOLD! Little prizes first, big prizes last." }); }
  return out; }   // 🏆 Dec 11: Monday's "Last week's winners" step
function extraSteps0(cls, k, base) {
  // 🎬 Nov 30: as many videos as she adds, each its own step, in her order (none = no video steps)
  const V = videosOf(cls, k).map((v, i) => ({ k: "video", vid: v.id, vi: i, ic: "\u{1F3AC}", t: v.t || "Video " + (i + 1), tab: "daily", card: "mxVideoCard", tip: "Playing on the student screen (the projector tab). Students see \u201CLook at the teacher\u2019s screen!\u201D" }));
  // 🏆 Dec 3 (Ms. Ariana): Afternoon mode shows the updated Winter Cup right after the Duck Showdown
  if (k === "pm") { const out = V.concat(base), d = azToday();
    // 🏁 Dec 10 (Ms. Ariana): the Daily Challenge in Afternoon mode too (right after the Announcements): how everyone did today
    if (dcClassOn(cls)) { const ni = out.findIndex(x => x.k === "news"); out.splice(ni >= 0 ? ni + 1 : out.length, 0, { k: "dchal", ic: "\u{1F3C1}", t: "Daily Challenge", tab: "daily", card: "dcCard", tip: "Today\u2019s challenge: " + dcClassName(cls) + ". Everyone\u2019s Challenges tab is open so they can finish it and open their prize." }); }
    if (wcOn(d) && d >= "2026-12-01" && d <= "2026-12-17") { const i = Math.max(out.findIndex(x => x.k === "dchal"), out.findIndex(x => x.k === "news")), W = { k: "wcup", ic: "\u{1F3C6}", t: "Winter Cup", tab: "daily", card: "wcCard", tip: "The updated Winter Class Cup on the big screen: how today's match is going and the standings." };
      out.splice(i >= 0 ? i + 1 : out.length, 0, W); }
    return out; }
  const out = [{ k: "music", ic: "\u{1F3B5}", t: "Music", tab: "daily", card: "mxMusicCard", tip: "Tap \u25B6 Play the song. Students rate it out of 5 stars on their screens." },
    { k: "warm", ic: "\u{1F64B}", t: "Warm-up", tab: "daily", card: "mxWarmCard", tip: "Students answer on their screens. Answers pop onto the student screen as they come in." }];
  if (dcClassOn(cls)) out.push({ k: "dchal", ic: "\u{1F3C1}", t: "Daily Challenge", tab: "daily", card: "dcCard", tip: "Announce today\u2019s challenge: " + dcClassName(cls) + ". Students see their progress on the left side of their page all day." });   // 🏁 Dec 2
  // 🏆 Dec 2: the Winter Cup comes right after the videos (after the Announcements when there are no videos)
  let WC = null;
  { const d = azToday(); if (wcOn(d) && d >= "2026-12-01" && d <= "2026-12-17") WC = ({ k: "wcup", ic: "\u{1F3C6}", t: "Winter Cup", tab: "daily", card: "wcCard", tip: "The Winter Class Cup on the big screen: our last match, today's match and the standings or bracket." }); }   // 🏆 Nov 30
  // 👗 Dec 14 (Ms. Ariana): the fashion vote is OFF in Morning mode; students vote in the Fashion Studio on Planet JP instead
  if (false && fsVoteDay(cls)) out.push({ k: "fsvote", ic: "\u{1F457}", t: "Fashion vote", tab: "daily", card: "fsSetupCard", tip: "Every look this week is on the student screen. Students pick their favorite, then keep the champ or switch." });   // 👗 Nov 30
  if (brOn(cls)) out.push({ k: "bracket", ic: "\u{1F3C6}", t: "Bracket Battle", tab: "daily", card: "brCard", tip: "Students send answers, you pick 4, 8 or 16, then the class votes one matchup at a time." });   // 🏆 Dec 2: before her slides, only on days she planned it
  slidesOf(cls).forEach((s, i) => out.push({ k: "slide", si: i, sid: s.id, ic: "\u{1F5BC}\uFE0F", t: s.label || "Slide " + (i + 1), tab: "daily", card: "mxSlideCard", tip: s.link ? "Students get a \u201CGo to this link\u201D button." : "Full screen on the student screen." }));
  base.forEach(st => { out.push(st); if (st.k === "news") { V.forEach(v => out.push(v)); if (WC) { out.push(WC); WC = null; } } });
  if (WC) out.splice(Math.min(out.length, 2), 0, WC);   // no Announcements step today: keep it near the start like before
  return out;
}

/* ---------- picking apart a video link ---------- */
function embed(url) {
  const u = String(url || "").trim();
  let m = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return { kind: "frame", src: "https://www.youtube.com/embed/" + m[1] + "?autoplay=1&rel=0" };
  m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if (m) return { kind: "frame", src: "https://drive.google.com/file/d/" + m[1] + "/preview" };
  m = u.match(/vimeo\.com\/(\d+)/);
  if (m) return { kind: "frame", src: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1" };
  if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(u)) return { kind: "video", src: u };
  return { kind: "frame", src: u };
}
const safeUrl = u => (/^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "");

/* ---------- results ---------- */
export function musicVotes(cls, students) {
  const id = music(cls).id; if (!id) return { n: 0, avg: 0, by: [0, 0, 0, 0, 0] };
  const by = [0, 0, 0, 0, 0]; let n = 0, sum = 0;
  (students || []).forEach(s => { const v = s.mv; if (v && v.id === id && v.s >= 1 && v.s <= 5) { n++; sum += v.s; by[v.s - 1]++; } });
  return { n, avg: n ? sum / n : 0, by };
}
export function warmAnswers(cls, students) {
  const hide = mx(cls).warmHide || {}, d = warmDay(cls);   // hidden = warmHide[sid] is that day (so hiding lasts one day)
  return (students || []).filter(s => !s.isTeacher && s.wa && s.wa.id === d && (s.wa.e || s.wa.t)).map(s => ({ id: s.id, n: nm(s), e: String(s.wa.e || ""), t: String(s.wa.t || ""), at: s.wa.at || "", hid: hide[s.id] === d }))
    .sort((a, b) => String(a.at).localeCompare(String(b.at)));
}
const starRow = (avg, big) => '<span class="mxstars' + (big ? " big" : "") + '">' + [1, 2, 3, 4, 5].map(i => '<i style="--f:' + Math.max(0, Math.min(1, avg - i + 1)).toFixed(2) + '">★</i>').join("") + "</span>";

/* ---------- the music slide (projector, student pop-up and console preview share it) ---------- */
// 🎵 Nov 30 (Ms. Ariana): each school day has its music theme
export const MUSIC_DAY = ["", "MUSICAL MONDAY", "THEME SONG TUESDAY", "WACKY WEDNESDAY", "THROWBACK THURSDAY", "FEEL GOOD FRIDAY"];
// 🗓️ Nov 30: the theme follows the day the song is FOR (its id starts with that date), so after school it already shows tomorrow's theme
const wdOfIso = iso => { const d = new Date(iso + "T12:00:00").getDay(); return d >= 1 && d <= 5 ? d : 1; };
const musicDayOf = M => { const d = String((M && M.id) || "").slice(0, 10); return /^\d{4}-\d\d-\d\d$/.test(d) && d >= azToday() ? wdOfIso(d) : wdNow(); };
// ⏳ Nov 30: students can rate only after 30 seconds of listening: from when she taps ▶ Play the song (mmx.music.pl), or else from when Morning mode reached the Music step (mm.at)
export const RATE_WAIT = 30000;
export function rateOpenAt(cls) { const M = music(cls), mm = (cls && cls.mm) || {}, at = Number(mm.at) || 0, pl = Number(M.pl) || 0;
  const start = pl && (!at || pl >= at - 5000) ? pl : at; return start ? start + RATE_WAIT : 0; }
const musicTitle = M => { const t = String(M.title || "").trim(); return !t || MUSIC_DAY.some(x => x && x === t.toUpperCase()) ? MUSIC_DAY[musicDayOf(M)] : t; };
// 🎬 afternoon video themes (cls.mmx.pmThemes[1..5] to rename them); after 1 pm the console preps for the next school day
export const PM_DAY = ["", "Mind Blown Monday", "This or That Tuesday", "Wacky Wednesday", "Travel Thursday", "Furry Friday"];
const pmTheme = (cls, d) => String(((mx(cls).pmThemes || {})[d]) || PM_DAY[d] || "");
const afterOne = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes() >= 13 * 60; };
const prepIso = cls => (cls && cls.mm && cls.mm.on) || !afterOne() ? azToday() : nextDay(cls);
function musicSlide(cls, pics, extra) {
  const M = music(cls), bg = pics && pics["mx-music"];
  return '<div class="mxmusic"' + (bg ? ' style="background-image:url(' + bg + ')"' : "") + '><div class="mxmtext">' +
    '<div class="mxmtitle">' + esc(musicTitle(M)) + "</div>" +
    (M.song ? '<div class="mxmsong">\u{1F3B5} ' + esc(M.song) + "</div>" : "") +
    (M.artist ? '<div class="mxmline">Artist: <b>' + esc(M.artist) + "</b></div>" : "") +
    (M.by ? '<div class="mxmline">Suggested by: <b>' + esc(M.by) + "</b></div>" : "") +
    '<div class="mxmprompt">' + esc(M.prompt || "How many stars out of 5 would you rate the song?") + "</div>" + (extra || "") + "</div></div>";
}

/* ---------- 📺 the student screen (projector tab) for these steps; "" = not one of these steps ---------- */
export function mxScreen(step, cls, students, pics) {
  if (step && step.k === "bracket") return brScreen(cls, students);
  if (step && step.k === "dchal") return dcScreen(cls, students);
  if (step && step.k === "inc") return incScreen(cls, students, step.v);
  if (step && step.k === "incwin") return incWinScreen(cls, students);
  if (step && step.k === "auclive") return aucLiveScreen(cls, students);
  if (!step) return "";
  if (step.k === "music") {
    const V = musicVotes(cls, students), link = safeUrl(music(cls).link);
    return '<div class="mxscreen">' + musicSlide(cls, pics, '<div class="mxresult">' + starRow(V.avg, true) + '<b>' + (V.n ? V.avg.toFixed(1) : "–") + '</b><span>' + V.n + " vote" + (V.n === 1 ? "" : "s") + "</span></div>" +
      (link ? '<a class="btn gold mxplay" data-mx="mplay" href="' + esc(link) + '" target="_blank" rel="noopener">▶ Play the song</a>' : "")) + "</div>";
  }
  if (step.k === "warm") {
    const A = warmAnswers(cls, students).filter(a => !a.hid), K = warmKind(cls);
    const wbg = warmBg(cls, pics), q = warmPrompt(cls);
    const abg = warmAns(cls, pics);
    if (warmRevealed(cls)) return '<div class="mxscreen mxwarmscr mxreveal' + (abg ? " hasbg fit" : "") + '"' + (abg ? ' style="background-image:url(' + abg + ')"' : "") + '>' + (abg ? "" : '<div class="mxwtop"><span class="mxwtag">\u{1F440} THE ANSWER</span>' + (q ? "<h1>" + esc(q) + "</h1>" : "") + '<p>Add an answer picture in the Warm-up card.</p></div>') + "</div>";
    // 🙋 Nov 30: the instructions sit in a banner across the TOP; the background picture is the question
    const ins = K === "zoom" ? "\u{1F4AC} Answer in our Zoom chat!" : K === "blank" ? "\u270F\uFE0F Fill in the blank on your screen!" : K === "guess" ? "\u{1F914} One guess each, on your screen!" : "\u{1F600} Send an emoji or a few words from your screen!";
    const nClue = K === "guess" ? clueList(cls, pics).length : 0;
    const top = '<div class="mxwins"><span class="mxwtag">\u{1F64B} WARM-UP \u00b7 ' + WD[warmWd(cls)] + "</span><b>" + ins + "</b>" + (nClue > 1 ? '<span class="mxwclue">Clue ' + (Math.min(warmPicI(cls), nClue - 1) + 1) + " of " + nClue + "</span>" : "") + (K === "zoom" ? "" : '<span class="mxwn">' + A.length + "</span>") + "</div>";
    const main = '<div class="mxwmain">' + (wbg ? "" : q ? '<div class="mxwtop"><h1>' + esc(q) + "</h1></div>" : '<div class="mxwtop"><p>' + WD[warmWd(cls)] + '\u2019s warm-up picture isn\u2019t uploaded yet (console \u2192 This week\u2019s warm-ups).</p></div>') + "</div>";
    if (K === "zoom") return '<div class="mxscreen mxwarmscr mxtopins' + (wbg ? " hasbg fit" : "") + '"' + (wbg ? ' style="background-image:url(' + wbg + ')"' : "") + ">" + top + main + "</div>";
    return '<div class="mxscreen mxwarmscr mxsidel mxtopins' + (wbg ? " hasbg fit" : "") + '"' + (wbg ? ' style="background-image:url(' + wbg + ')"' : "") + ">" + top + main +
      '<div class="mxwside"><div class="mxbubbles">' + A.map((a, i) => '<div class="mxbub c' + (i % 6) + '" style="animation-delay:' + Math.min(i, 8) * 0.05 + 's">' + (K === "emoji" || a.e ? '<span class="mxbe">' + esc(a.e || "\u{1F4AC}") + "</span>" : "") + "<span class='mxbt'>" + (a.t ? "<i>" + (K === "blank" && nBlanks(warmSentence(cls)) > 1 ? filledHTML(warmSentence(cls), a.t) : esc(a.t)) + "</i>" : "") + "<b>" + esc(a.n) + "</b></span></div>").join("") + "</div></div></div>";
  }
  if (step.k === "fsvote") return fsVoteScreen(cls, students);
  if (step.k === "wcup") return '<div class="mxscreen wcscreen">' + wcPage(cls, students, { screen: true }) + "</div>";
  if (step.k === "slide") {
    const s = slidesOf(cls).find(x => x.id === step.sid), img = s && pics && pics["mx-" + s.id];
    return '<div class="mxscreen mxslide">' + (img ? '<img src="' + img + '" alt="">' : '<p class="mxnoimg">This slide has no picture yet.</p>') +
      (s && safeUrl(s.link) ? '<div class="mxlinkbar">\u{1F517} The link is on everyone’s screen now</div>' : "") + "</div>";
  }
  if (step.k === "video") {
    const k = (cls.mm && cls.mm.k) || "am", v = videosOf(cls, k).find(x => x.id === step.vid);
    if (!v) return '<div class="mxscreen mxvid"><p class="mxnoimg">No video added for this one. Add one on the console.</p></div>';
    const E = embed(v.url);
    const th = k === "pm" && videosOf(cls, "pm")[0] && videosOf(cls, "pm")[0].id === v.id ? pmTheme(cls, wdNow()) : "";
    return '<div class="mxscreen mxvid">' + (th || v.t ? '<div class="mxvtitle">\u{1F3AC} ' + (th ? "<b>" + esc(th) + "</b>" + (v.t ? " \u00b7 " : "") : "") + esc(v.t || "") + "</div>" : "") +
      (E.kind === "video" ? '<video src="' + esc(E.src) + '" controls autoplay playsinline></video>' : '<iframe src="' + esc(E.src) + '" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>') + "</div>";
  }
  return "";
}

/* ---------- 🧭 the console cards (the guided step opens just its card) ---------- */
let open1 = "";
export function mxCards(cls, students, pics, S) {
  if (!cls) return "";
  const on = k => S && S.step && S.step.k === k;
  return musicCard(cls, students, pics, on("music")) + warmCard(cls, students, on("warm"), pics) + slideCard(cls, pics, S) + dcCard(cls, students, on("dchal")) + brCard(cls, students, on("bracket")) + videoCard(cls, S);
}

/* ---------- 🎵 Nov 30: song requests ----------
   Students: one request a week (st.songReq = { wk: Monday, song, artist, at }), from the Checklist.
   Ms. Ariana (Music card): an inbox of new requests (✅ add to the line-up / ✖ remove; handled ones are remembered in
   cls.mmx.songSeen[sid] = that request's at, so nothing is written to student docs), the ordered line-up cls.mmx.songQ
   (she can add her own and reorder), and "Use next song". After 1 pm, once today's song has played, the console loads
   the next song in the line-up for the next school day (link blank, she adds it that afternoon). */
const isoD = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
export const songWeek = () => { if (planNextOk()) return nxWeek(); const t = new Date(azToday() + "T12:00:00"), w = t.getDay(); t.setDate(t.getDate() - (w === 0 ? 6 : w - 1)); return isoD(t); };   // 📅 Dec 11: after Friday 1 pm, requests are for next week
// 🗓️ Dec 17 (Ms. Ariana): look up to 60 days ahead, so the morning set-up before a long break (marked on the break calendar)
// is for the first school day AFTER the break (it used to give up after 14 days and use today)
function nextDay(cls) { const t = new Date(azToday() + "T12:00:00"); for (let i = 0; i < 60; i++) { t.setDate(t.getDate() + 1); const iso = isoD(t), w = t.getDay(); if (w && w < 6 && !((cls && cls.offDays) || {})[iso]) return iso; } return azToday(); }
const songQ = cls => (mx(cls).songQ || []).slice();
const songSeen = cls => mx(cls).songSeen || {};
export const songInbox = (cls, students) => (students || []).filter(x => !x.isTeacher && x.songReq && x.songReq.song && songSeen(cls)[x.id] !== x.songReq.at)
  .sort((a, b) => String(a.songReq.at).localeCompare(String(b.songReq.at)));
export const SONG_CATS = ["", "Musical Monday: Broadway + musical songs", "Theme Song Tuesday: theme songs from games or shows", "Wacky Wednesday: weird, silly songs", "Throwback Thursday: older songs", "Feel Good Friday: anything else that feels good"];
const catName = d => (SONG_CATS[d] || "").split(":")[0];
const catSel = (id, v) => '<select class="mxin songcat" id="' + id + '"><option value="">Which day is it for?</option>' + [1, 2, 3, 4, 5].map(d => '<option value="' + d + '"' + (Number(v) === d ? " selected" : "") + ">" + esc(SONG_CATS[d]) + "</option>").join("") + "</select>";
const fixLink = u => { u = String(u || "").trim().slice(0, 400); return !u ? "" : safeUrl(u) || "https://" + u.replace(/^\/+/, ""); };
const firstName = x => String((x && (x.name || x.fullName)) || "").trim().split(/\s+/)[0];
export function songReqHTML(st, cls) {
  if (!st || !cls) return "";
  const r = st.songReq && st.songReq.wk === songWeek() ? st.songReq : null, edit = songEdit;
  let h = '<div class="card songreq"><div class="card-head"><h2>\u{1F3B5} Request a song</h2><span class="fact">1 per week</span></div>';
  if (r && !edit) return h + "<p>You requested <b>" + esc(r.song) + "</b>" + (r.artist ? " by <b>" + esc(r.artist) + "</b>" : "") + (r.d ? " for <b>" + esc(catName(r.d)) + "</b>" : "") + " \u2705 Ms. Ariana will check it and add it to Music time.</p>" +
    '<button class="btn ghost small" data-songedit="1">\u270F\uFE0F Change my request</button></div>';
  return h + '<p class="small" style="margin:0 0 6px;">Pick a song for our morning Music time! Keep it school-friendly. Ms. Ariana checks every request.</p>' +
    '<div class="row" style="gap:6px;flex-wrap:wrap;"><input id="songName" maxlength="60" placeholder="Song name" value="' + esc(r ? r.song : "") + '"><input id="songArtist" maxlength="60" placeholder="Artist (who sings it)" value="' + esc(r ? r.artist || "" : "") + '">' + catSel("songCat", r && r.d) +
    '<button class="btn gold small" data-songsave="' + songWeek() + '">\u{1F4E8} Send my request</button>' + (r ? '<button class="btn ghost small" data-songedit="0">Cancel</button>' : "") + "</div></div>";
}
export let songEdit = false;
export const setSongEdit = v => { songEdit = !!v; };
function songsHTML(cls, students) {
  const inbox = songInbox(cls, students), Q = songQ(cls);
  let h = '<details class="mxdet songs"' + (open1 === "songs" || inbox.length ? " open" : "") + ' data-mxdet="songs"><summary>\u{1F3B5} Song requests <span class="mxbadge">' + inbox.length + " new</span> · " + Q.length + " in the line-up</summary>";
  h += inbox.length ? '<div class="songlist">' + inbox.map(x => '<div class="songrow new"><span><b>' + esc(x.songReq.song) + "</b>" + (x.songReq.artist ? " · " + esc(x.songReq.artist) : "") + " <small>from " + esc(firstName(x)) + "</small>" + (x.songReq.d ? ' <span class="songtag d' + x.songReq.d + '">' + esc(catName(x.songReq.d)) + "</span>" : "") + "</span>" +
    '<button class="btn small" data-mx="sadd:' + x.id + '">\u2705 Add</button><button class="btn small ghost" data-mx="sno:' + x.id + '" title="Not appropriate / skip">\u2716 Remove</button></div>').join("") + "</div>"
    : '<p class="small muted" style="margin:4px 0;">No new requests. Students send them from their Checklist (1 a week).</p>';
  h += "<b>Line-up</b> <small class=\"muted\">(each day loads its songs from the top down)</small>";
  const row = (q, i) => { const same = Q.map((z, k) => [z, k]).filter(([z]) => (Number(z.d) || 0) === (Number(q.d) || 0)).map(([, k]) => k), at = same.indexOf(i);
    return '<li class="songrow"><span><b>' + esc(q.song) + "</b>" + (q.artist ? " · " + esc(q.artist) : "") + (q.by ? " <small>by " + esc(q.by) + "</small>" : "") + "</span>" +
      '<input class="mxin sqlink' + (q.link ? " has" : "") + '" id="sql-' + i + '" maxlength="400" placeholder="\u{1F517} link (optional)" value="' + esc(q.link || "") + '"><button class="btn small ghost" data-mx="sqlink:' + i + '" title="Save the link">\u{1F4BE}</button>' +
      '<button class="btn small ghost" data-mx="squp:' + i + '"' + (at > 0 ? "" : " disabled") + '>\u25B2</button><button class="btn small ghost" data-mx="sqdown:' + i + '"' + (at < same.length - 1 ? "" : " disabled") + '>\u25BC</button><button class="btn small ghost" data-mx="sqdel:' + i + '">\u2716</button></li>'; };
  h += [1, 2, 3, 4, 5, 0].map(d => { const L = Q.map((q, i) => [q, i]).filter(([q]) => (Number(q.d) || 0) === d); if (!L.length && !d) return "";
    return '<div class="songday"><b class="songtag d' + d + '">' + esc(d ? catName(d) : "Any day") + "</b> <small>" + L.length + " song" + (L.length === 1 ? "" : "s") + "</small>" + (L.length ? '<ol class="songlist">' + L.map(([q, i]) => row(q, i)).join("") + "</ol>" : '<p class="small muted" style="margin:2px 0 6px;">None yet.</p>') + "</div>"; }).join("") +
    '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px;"><input class="mxin" id="sqSong" maxlength="60" placeholder="Add your own: song"><input class="mxin" id="sqArtist" maxlength="60" placeholder="Artist"><input class="mxin" id="sqBy" maxlength="40" placeholder="Suggested by (optional)"><input class="mxin" id="sqLink" maxlength="400" placeholder="Song link (optional, or add it later)">' + catSel("sqCat", "") + '<span></span><button class="btn small" data-mx="sqmine">\u2795 Add</button></div>' +
    '<div class="row" style="gap:6px;margin-top:8px;"><button class="btn small gold" data-mx="snext"' + (Q.length ? "" : " disabled") + '>\u23ED\uFE0F Use the next song now</button><span class="small muted">After 1 pm the next school day\u2019s song loads by itself from the top of that day\u2019s list, with its link if you saved one. Set up the whole week ahead of time!</span></div></details>';
  return h;
}
let lastStudents = [];
let autoKey = "";
function songAuto(cls) {
  if (!C || !C.save) return; const Q = songQ(cls); if (!Q.length) return;
  const now = new Date(), hm = now.getHours() * 60 + now.getMinutes(), d = azToday(), M = music(cls), day = String(M.id || "").slice(0, 10);
  if (hm < 13 * 60 || (day && day > d) || autoKey === d) return;
  autoKey = d; const nd = nextDay(cls), wd = wdOfIso(nd); if (!Q.some(q => Number(q.d) === wd)) return;   // no request for that day: leave it for her
  useNext(cls, nd, "\u{1F3B5} Tomorrow\u2019s song is loaded from the line-up.", true);
}
function useNext(cls, dayId, msg, auto) {
  const Q = songQ(cls); if (!Q.length) return; const wd = wdOfIso(dayId);
  let i = Q.findIndex(q => Number(q.d) === wd); if (i < 0 && !auto) i = Q.findIndex(q => !Number(q.d)); if (i < 0) return C.flash && C.flash("\u{1F3B5} No " + catName(wd) + " songs in the line-up yet. Type one in the Music card and Save.");
  const q = Q.splice(i, 1)[0], M = Object.assign({}, music(cls));
  Object.assign(M, { song: q.song || "", artist: q.artist || "", by: q.by || "", link: q.link || "", id: dayId + "-" + nid(), q, mine: false });
  return C.save({ "mmx.music": M, "mmx.songQ": Q }, msg);
}
function musicCard(cls, students, pics, live) {
  lastStudents = students; songAuto(cls);
  const M = music(cls), V = musicVotes(cls, students), link = safeUrl(M.link);
  const f = (k, ph, v) => '<input class="mxin" data-mxf="' + k + '" maxlength="90" placeholder="' + ph + '" value="' + esc(v || "") + '">';
  const forD = String(M.id || "").slice(0, 10), forTxt = /^\d{4}-/.test(forD) ? (forD === azToday() ? "today" : forD > azToday() ? WD[wdOfIso(forD)] : "an earlier day") : "";
  return '<div class="card mxcard" id="mxMusicCard"><div class="card-head"><h2>\u{1F3B5} Music' + (forTxt ? ' <small class="mxfor">for ' + forTxt + (M.mine ? " \u00b7 you picked it" : M.q ? " \u00b7 from requests" : "") + "</small>" : "") + '</h2><span class="fact">' + (V.n ? "★ " + V.avg.toFixed(1) + " · " : "") + V.n + " vote" + (V.n === 1 ? "" : "s") + "</span></div>" +
    '<div class="mxmgrid"><div class="mxprev">' + musicSlide(cls, pics, '<div class="mxresult">' + starRow(V.avg) + "<b>" + (V.n ? V.avg.toFixed(1) : "–") + "</b><span>" + V.n + " votes</span></div>") + "</div>" +
    '<div class="mxform">' + f("title", "Title (blank = the day’s theme: " + MUSIC_DAY[musicDayOf(M)].toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) + ")", MUSIC_DAY.includes(String(M.title || "").toUpperCase()) ? "" : M.title) + f("song", "Song name", M.song) + f("artist", "Artist", M.artist) + f("by", "Suggested by", M.by) +
    f("prompt", "Question for students", M.prompt || "How many stars out of 5 would you rate the song?") + f("link", "Song link (YouTube, Spotify…)", M.link) +
    '<div class="row" style="gap:6px;flex-wrap:wrap;"><button class="btn small" data-mx="msave">\u{1F4BE} Save words</button><button class="btn small ghost" data-mx="mnew" title="Saves the words and starts fresh votes">\u{1F504} New song (clear votes)</button>' +
    '<label class="btn small ghost">\u{1F5BC}️ Background<input type="file" accept="image/*" data-mxup="music" hidden></label></div></div></div>' +
    '<div class="row" style="gap:8px;margin-top:10px;">' + (link ? '<a class="btn gold" data-mx="mplay" href="' + esc(link) + '" target="_blank" rel="noopener">▶ Play the song</a>' : '<span class="small muted">Add a song link to get a ▶ Play button.</span>') +
    (V.n ? '<span class="mxbars">' + V.by.map((c, i) => '<span title="' + (i + 1) + " stars: " + c + '"><i style="height:' + (V.n ? Math.round(c / V.n * 100) : 0) + '%"></i><small>' + (i + 1) + "★</small></span>").join("") + "</span>" : "") + "</div>" + songsHTML(cls, students) + "</div>";
}
function warmCard(cls, students, live, pics) {
  const A = warmAnswers(cls, students), P = (mx(cls).warm || {}).p || {};
  let h = '<div class="card mxcard" id="mxWarmCard"><div class="card-head"><h2>\u{1F64B} Warm-up</h2><span class="fact">' + A.length + " answer" + (A.length === 1 ? "" : "s") + " today</span></div>" +
    '<div class="mxmgrid"><div class="mxwprev' + (warmBg(cls, pics) ? " hasbg" : "") + '"' + (warmBg(cls, pics) ? ' style="background-image:url(' + warmBg(cls, pics) + ')"' : "") + '><span class="mxwtag">\u{1F64B} WARM-UP \u00b7 ' + WD[warmWd(cls)] + (warmDay(cls) !== azToday() ? " (next)" : "") + "</span>" + (warmBg(cls, pics) ? "" : "<b>Add " + WD[warmWd(cls)] + "\u2019s picture below</b>") + "</div>" +
    '<div class="mxform"><p class="small muted" style="margin:0;">Your picture is the question (students see it on the big screen).</p>' +
      '<div class="mxreveal-ctl"><b>\u{1F440} Answer reveal</b> <span class="small muted">Show the question first, then tap Reveal to put ' + WD[warmWd(cls)] + '\u2019s answer picture on the big screen.</span><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px;">' +
      (warmKind(cls) === "guess" && clueList(cls, pics).length > 1 && !warmRevealed(cls) ? (() => { const n = clueList(cls, pics).length, i = Math.min(warmPicI(cls), n - 1);
        return '<button class="btn small ghost" data-mx="wclue:' + (i - 1) + '"' + (i ? "" : " disabled") + '>\u25C0 Back</button><span class="mxcluen">Clue ' + (i + 1) + " of " + n + '</span><button class="btn small" data-mx="wclue:' + (i + 1) + '"' + (i < n - 1 ? "" : " disabled") + ">Next clue \u25B6</button>"; })() : "") +
      (warmRevealed(cls) ? '<button class="btn small ghost" data-mx="wunreveal">\u21A9\uFE0F Back to the question</button>' : '<button class="btn small gold" data-mx="wreveal"' + (warmAns(cls, pics) ? "" : " disabled") + ">\u{1F440} Reveal the answer" + (warmKind(cls) === "guess" ? " (picture 4)" : "") + "</button>") + "</div></div></div></div>" +
    // 📅 the whole week at once: a question picture + (optional) answer picture for each day
    '<div class="mxweek"><b>\u{1F4C5} ' + (nextOn() ? "Next week\u2019s" : "This week\u2019s") + ' warm-ups</b> <small class="muted">add the whole week at once · each day keeps its pictures until you change them</small><div class="mxwgrid">' + [1, 2, 3, 4, 5].map(d => { const q = pics && pics["wk-q-" + d], an = pics && pics["wk-a-" + d], on = d === warmWd(cls);
      const slot = (k, img, lab) => '<label class="mxwslot' + (img ? " has" : "") + '"' + (img ? ' style="background-image:url(' + img + ')"' : "") + '><span>' + (img ? "" : "\u2795 ") + lab + '</span><input type="file" accept="image/*" data-mxwk="' + k + "-" + d + '" hidden></label>' + (img ? '<button class="mxwx" data-mx="wkdel:' + k + "-" + d + '" title="Remove">\u2716</button>' : "");
      return '<div class="mxwday' + (on ? " on" : "") + '"><b>' + WD[d] + '</b><small>' + esc(WKINDS[warmKind(cls, d)] || "") + '</small>' + (warmKind(cls, d) === "guess" ? '<div class="mxwpair four">' + [["q", "Picture 1"], ["c2", "Picture 2"], ["c3", "Picture 3"], ["a", "4 = Answer"]].map(([k, lab]) => '<div class="mxwcell">' + slot(k, pics && pics["wk-" + k + "-" + d], lab) + "</div>").join("") + "</div>"
          : '<div class="mxwpair"><div class="mxwcell">' + slot("q", q, "Question") + '</div><div class="mxwcell">' + slot("a", an, "Answer") + "</div></div>") +
        (warmKind(cls, d) === "blank" ? '<textarea class="mxin mxsentin" data-mxsent="' + d + '" maxlength="160" rows="2" placeholder="Sentence for students, use ___ for the blank">' + esc(warmSentence(cls, d)) + '</textarea><button class="btn small" data-mx="wsent:' + d + '">\u{1F4BE} Save sentence</button>' : "") + "</div>"; }).join("") + "</div></div>";
  h += A.length ? '<div class="mxans">' + A.map(a => '<button class="mxa' + (a.hid ? " hid" : "") + '" data-mx="whide:' + a.id + '" title="' + (a.hid ? "Hidden. Tap to show it" : "Tap to hide it from the screen") + '"><span>' + esc(a.e || "\u{1F4AC}") + "</span><b>" + esc(a.n) + "</b>" + (a.t ? "<i>" + esc(a.t) + "</i>" : "") + "</button>").join("") + "</div>" +
    '<p class="small muted" style="margin:4px 0 0;">Tap an answer to hide it from the student screen (tap again to show it).</p>' : '<p class="small muted">No answers yet. They pop in as students send them.</p>';
  h += '<details class="mxdet"' + (open1 === "warm" ? " open" : "") + ' data-mxdet="warm"><summary>✏️ Change each day’s kind of warm-up</summary>' + [1, 2, 3, 4, 5].map(d => '<label class="mxpl"><b>' + WD[d] + '</b><select class="mxin mxks" data-mxk="' + d + '">' + Object.keys(WKINDS).map(k => '<option value="' + k + '"' + (warmKind(cls, d) === k ? " selected" : "") + ">" + WKINDS[k] + "</option>").join("") + "</select></label>").join("") +
    '<p class="small muted" style="margin:4px 0;">The question comes from your background picture every day.</p><button class="btn small" data-mx="wsave">\u{1F4BE} Save</button></details>';
  return h + "</div>";
}
function slideCard(cls, pics, S) {
  const L = slidesOf(cls), cur = S && S.step && S.step.k === "slide" ? S.step.sid : "";
  let h = '<div class="card mxcard" id="mxSlideCard"><div class="card-head"><h2>\u{1F5BC}️ Slides</h2><span class="fact">' + L.length + " slide" + (L.length === 1 ? "" : "s") + " in Morning mode</span></div>" +
    '<p class="small muted" style="margin:0 0 8px;">Each slide is its own Morning mode step (after the Warm-up), full screen on the student screen. Add a link and every student gets a “Go to this link” button.</p>';
  h += '<div class="mxslides">' + L.map((s, i) => '<div class="mxsl' + (s.id === cur ? " on" : "") + '"><div class="mxthumb">' + (pics && pics["mx-" + s.id] ? '<img src="' + pics["mx-" + s.id] + '" alt="">' : "<span>No picture</span>") + "</div>" +
    '<input class="mxin" data-mxsl="label:' + s.id + '" maxlength="40" placeholder="Name (like Agenda)" value="' + esc(s.label || "") + '">' +
    '<input class="mxin" data-mxsl="link:' + s.id + '" maxlength="400" placeholder="Link for students (optional)" value="' + esc(s.link || "") + '">' +
    '<div class="row" style="gap:4px;flex-wrap:wrap;"><label class="btn small ghost">\u{1F4F7} Picture<input type="file" accept="image/*" data-mxup="' + s.id + '" hidden></label>' +
    '<button class="btn small ghost" data-mx="sup:' + s.id + '"' + (i ? "" : " disabled") + '>◀</button><button class="btn small ghost" data-mx="sdown:' + s.id + '"' + (i < L.length - 1 ? "" : " disabled") + '>▶</button>' +
    '<button class="btn small danger" data-mx="sdel:' + s.id + '">✖</button></div></div>').join("") +
    '<label class="mxsl add"><span>➕ Add a slide</span><small>pick a picture (a screenshot of your slide works great)</small><input type="file" accept="image/*" data-mxup="new" hidden></label></div>';
  return h + '<div class="row" style="margin-top:8px;"><button class="btn small" data-mx="ssave">\u{1F4BE} Save names + links</button></div></div>';
}
function videoCard(cls, S) {
  let h = '<div class="card mxcard" id="mxVideoCard"><div class="card-head"><h2>\u{1F3AC} Videos</h2><span class="fact">Morning: after Announcements \u00b7 Afternoon: first</span></div>' +
    '<p class="small muted" style="margin:0 0 6px;">Add as many as you need. Each one is its own step, in this order. They play only on the student screen (your projector tab); students see \u201CLook at the teacher\u2019s screen!\u201D</p>';
  const cur = S && S.step && S.step.k === "video" ? S.step.vid : "";
  const list = (w, label, note) => { const L = rawVids(cls, w);
    return '<div class="mxvg"><b>' + label + " (" + L.length + ")</b>" + (note || "") + (L.length ? L.map((v, i) => '<div class="mxv' + (v.id === cur ? " on" : "") + '"><span class="mxvn">' + (i + 1) + '</span><span class="mxvt">' + (v.id === cur ? "\u25B6 " : "") + esc(v.t || v.url) + "</span>" +
      '<button class="btn small ghost" data-mx="vup:' + w + ":" + v.id + '"' + (i ? "" : " disabled") + '>\u25B2</button><button class="btn small ghost" data-mx="vdown:' + w + ":" + v.id + '"' + (i < L.length - 1 ? "" : " disabled") + '>\u25BC</button>' +
      '<button class="btn small danger" data-mx="vdel:' + w + ":" + v.id + '">\u2716</button></div>').join("") : '<p class="small muted" style="margin:4px 0;">None yet.</p>') +
      '<div class="row" style="gap:6px;flex-wrap:wrap;"><input class="mxin" id="mxvt-' + w + '" maxlength="60" placeholder="Name (optional)" style="flex:1;min-width:120px"><input class="mxin" id="mxvu-' + w + '" maxlength="400" placeholder="Video link (YouTube, Google Drive, .mp4)" style="flex:2;min-width:200px"><button class="btn small" data-mx="vadd:' + w + '">+ Add</button>' +
      (L.length ? '<button class="btn small ghost" data-mx="vclear:' + w + '">Clear all</button>' : "") + "</div></div>"; };
  h += list("am", "\u2600\uFE0F Morning videos");
  // 📅 afternoon: a list for each weekday (add the whole week at once); a day with none uses "Every afternoon"
  const pd = wdOfIso(prepIso(cls));
  h += '<div class="mxvg mxpmweek"><b>\u{1F307} Afternoon videos for the week</b><div class="mxpmtheme">\u{1F3AC} ' + (prepIso(cls) === azToday() ? "Today" : "Next school day") + " (" + WD[pd] + "): <b>" + esc(pmTheme(cls, pd)) + "</b> <small>(the title of the day\u2019s first afternoon video)</small>" +
    '<details class="mxdet"' + (open1 === "pmth" ? " open" : "") + ' data-mxdet="pmth"><summary>\u270F\uFE0F Rename the afternoon themes</summary>' + [1, 2, 3, 4, 5].map(d => '<label class="mxpl"><b>' + WD[d] + '</b><input class="mxin" data-mxpt="' + d + '" maxlength="40" value="' + esc(pmTheme(cls, d)) + '"></label>').join("") +
    '<button class="btn small" data-mx="ptsave">\u{1F4BE} Save themes</button></details></div>' +
    [1, 2, 3, 4, 5].map(d => '<details class="mxdet mxpmday' + (d === pd ? " on" : "") + '"' + (open1 === "pmd" + d || (d === pd && !open1) ? " open" : "") + ' data-mxdet="pmd' + d + '"><summary><b>' + WD[d] + "</b> \u00b7 " + esc(pmTheme(cls, d)) + " <small>(" + rawVids(cls, "pm" + d).length + ")</small></summary>" + list("pm" + d, WD[d] + " afternoon") + "</details>").join("") +
    '<details class="mxdet"' + (open1 === "pmall" ? " open" : "") + ' data-mxdet="pmall"><summary>Every afternoon <small>(used on a day with no videos of its own: ' + rawVids(cls, "pm").length + ")</small></summary>" + list("pm", "Every afternoon") + "</details></div>";
  return h + "</div>";
}

/* ---------- 🗓️ Get ready: everything for Morning + Afternoon mode in one place, plus the reminder ---------- */
const RKEY = "ck-mxready-";
const readyDone = k => { try { return localStorage.getItem(RKEY + k) === azToday(); } catch (e) { return false; } };
export function mxReminder(cls) {
  if (!cls || (cls.mm && cls.mm.on)) return "";
  const t = new Date(), h = t.getHours(), wd = t.getDay();
  const next = h >= 12 ? (wd === 5 ? "Monday" : wd === 6 || wd === 0 ? "" : "tomorrow") : (wd >= 1 && wd <= 5 ? "today" : "");
  if (!next) return "";
  const k = h >= 12 ? "pm" : "am"; if (readyDone(k)) return "";
  const M = music(cls), am = videosOf(cls, "am").length, pm = videosOf(cls, "pm").length, sl = slidesOf(cls).length;
  return '<div class="banner mxremind"><span>\u{1F5D3}\uFE0F <b>Get ready for ' + next + ':</b> song ' + (M.song ? "\u201C" + esc(M.song) + "\u201D" : "<i>not set</i>") + " \u00b7 warm-up \u00b7 " + sl + " slide" + (sl === 1 ? "" : "s") + " \u00b7 " + am + " morning + " + pm + " afternoon video" + (am + pm === 1 ? "" : "s") + "</span>" +
    '<span class="row" style="gap:6px;"><button class="btn small gold" data-mxgo="1">Set it up</button><button class="btn small ghost" data-mxok="' + k + '">All set \u2714</button></span></div>';
}
let setupOpen = false;
export function mxSetup(cls0, students, pics0, S0x) {
  const nxt = nextOn(), cls = nxt ? viewCls(cls0) : cls0, pics = nxt ? viewPics(pics0) : pics0, S = nxt ? null : S0x;
  const nd = new Date(nxWeek() + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const tog = planNextOk() ? '<div class="mxwkmode"><span>\u{1F4C5} Editing:</span><button class="btn small' + (nxt ? " ghost" : " gold") + '" data-mxwkmode="0">This week</button><button class="btn small' + (nxt ? " gold" : " ghost") + '" data-mxwkmode="1">Next week (Mon ' + nd + ')</button>' +
    (nxt ? '<small>Changes here are saved for next week only. This week (and this afternoon) stay the same. They move into place on Monday when the console opens.</small>' : "") + "</div>" : "";
  const M = music(cls), am = videosOf(cls, "am").length, pm = videosOf(cls, "pm").length, sl = slidesOf(cls).length;
  return '<details id="mxSetup" class="card mxsetup"' + (S || setupOpen ? " open" : "") + ' data-mxsetup="1"><summary class="mxsetuphead"><span>\u{1F5D3}\uFE0F <b>Get ready: Morning + Afternoon mode</b></span><span class="small muted">' +
    (M.song ? "\u{1F3B5} " + esc(M.song) : "\u{1F3B5} no song yet") + " \u00b7 " + sl + " slide" + (sl === 1 ? "" : "s") + " \u00b7 \u{1F3AC} " + am + " morning \u00b7 " + pm + " afternoon</span></summary>" +
    tog + '<p class="small muted" style="margin:4px 0 8px;">Set these up ahead of time (the afternoon before works great). When you start the mode they show up as steps: Music \u2192 Warm-up \u2192 Slides \u2192 \u2026 \u2192 Announcements \u2192 Videos. Afternoon: Videos first.</p>' + mxCards(cls, students, pics, S) + "</details>";
}
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const wm = ev.target.closest && ev.target.closest("[data-mxwkmode]"); if (wm) { editNext = wm.dataset.mxwkmode === "1"; setupOpen = true; if (C0 && C0.rerender) C0.rerender(); return; }
  const g = ev.target.closest && ev.target.closest("[data-mxgo],[data-mxok]"); if (!g) return;
  if (g.dataset.mxok) { try { localStorage.setItem(RKEY + g.dataset.mxok, azToday()); } catch (e) {} const b = g.closest(".mxremind"); if (b) b.remove(); return; }
  setupOpen = true; const el = document.getElementById("mxSetup"); if (el) { el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); }
});

/* ---------- console actions. c = { cls, save(fields) → Promise, upload(file, docId) → Promise, remove(docId), flash(msg, ok) } ---------- */
/* 📅 Dec 11 (Ms. Ariana): plan NEXT week's Morning/Afternoon mode from Friday 1 pm (and all weekend).
   A toggle on the Get-ready card switches between This week and Next week. Next week's changes go into cls.mmx.nx = { wk: next Monday,
   warm, vid, slides, pmt, … } and next week's warm-up pictures are saved as "nx-wk-…", so this week (and this Friday afternoon) stays
   exactly as it is. The first time the console opens on or after that Monday, it moves everything into place (one save).
   Song requests: after Friday 1 pm students' requests count for next week. */
const azNowD = () => new Date(azToday() + "T12:00:00");
export const planNextOk = () => { const n = new Date(), w = azNowD().getDay(); return w === 6 || w === 0 || (w === 5 && n.getHours() * 60 + n.getMinutes() >= 13 * 60); };
export const nxWeek = () => { const t = azNowD(), w = t.getDay(); t.setDate(t.getDate() + (w === 0 ? 1 : 8 - w)); return isoD(t); };
let editNext = false;
// the console also watches next week's warm-up pictures while planning (Fri 1 pm – Sun) and on Mon/Tue (to move them into place)
export const nxWatch = () => planNextOk() || [1, 2].includes(azNowD().getDay());
const nxOf = cls => { const n = mx(cls).nx; return n && n.wk === nxWeek() ? n : null; };
const isObj = v => v && typeof v === "object" && !Array.isArray(v);
const deepMerge = (a, b) => { const o = Object.assign({}, a); Object.keys(b || {}).forEach(k => { o[k] = isObj(o[k]) && isObj(b[k]) ? deepMerge(o[k], b[k]) : b[k]; }); return o; };
const nextOn = () => editNext && planNextOk();
export const viewCls = cls => { if (!cls || !nextOn()) return cls; const n = Object.assign({}, nxOf(cls) || {}); delete n.wk; return Object.assign({}, cls, { mmx: deepMerge(mx(cls), n) }); };
export const viewPics = pics => { if (!nextOn()) return pics; const o = Object.assign({}, pics || {}); Object.keys(pics || {}).forEach(k => { if (k.startsWith("nx-wk-")) o[k.slice(3)] = pics[k]; }); return o; };
const RUNTIME = /^mmx\.(music|songQ|songSeen|warmHide|warm\.rv|warm\.pi|nx)(\.|$)/;
let C0 = null, promoting = "";
const C = {
  get cls() { return C0 ? viewCls(C0.cls) : null; },
  flash: (...a) => C0 && C0.flash && C0.flash(...a),
  async save(d, msg) { if (!C0) return; if (!nextOn()) return C0.save(d, msg);
    const out = {}, wk = nxWeek(), cur = mx(C0.cls).nx; if (cur && cur.wk !== wk) await C0.save({ "mmx.nx": { wk } });
    Object.keys(d).forEach(k => { out[!RUNTIME.test(k) && k.startsWith("mmx.") ? "mmx.nx." + k.slice(4) : k] = d[k]; }); out["mmx.nx.wk"] = wk;
    return C0.save(out, msg ? "\u{1F4C5} Next week: " + msg : msg); },
  upload: (...a) => C0.upload(...a),
  remove: id => { if (nextOn() && /^mx-/.test(id) && (mx(C0.cls).slides || []).some(x => "mx-" + x.id === id)) return; return C0.remove && C0.remove(id); },   // this week's slide still uses it
  get uploadWeek() { return C0 && C0.uploadWeek ? (f, id) => C0.uploadWeek(f, nextOn() ? "nx-" + id : id) : null; },
  get removeWeek() { return C0 && C0.removeWeek ? id => C0.removeWeek(nextOn() ? "nx-" + id : id) : null; }
};
export function mxConsole(c) { C0 = c; mxPromote(); }
// on or after next week's Monday: move next week's plan into place (once)
async function mxPromote() {
  const cls = C0 && C0.cls, n = cls && mx(cls).nx; if (!n || !n.wk || azToday() < n.wk || promoting === n.wk) return; promoting = n.wk;
  const up = {}, flat = (o, p) => Object.keys(o).forEach(k => { if (p === "" && k === "wk") return; const v = o[k], key = p + k; if (isObj(v)) flat(v, key + "."); else up["mmx." + key] = v; });
  flat(n, ""); up["mmx.nx"] = null;
  if (C0.weekReady && !C0.weekReady() && nxWatch()) { promoting = ""; return; }   // wait until next week's pictures have loaded
  try { if (C0.weekIds && C0.copyWeek) for (const id of C0.weekIds().filter(x => x.startsWith("nx-wk-"))) await C0.copyWeek(id, id.slice(3));
    await C0.save(up, "\u{1F4C5} Next week\u2019s Morning + Afternoon mode plan is now this week\u2019s."); } catch (e) { promoting = ""; }
}
const val = sel => { const e = document.querySelector(sel); return e ? String(e.value || "").trim() : ""; };
const nid = () => Math.random().toString(36).slice(2, 8);
if (typeof document !== "undefined") {
  setInterval(() => { document.querySelectorAll(".mxcount[data-until]").forEach(e => { e.textContent = Math.max(0, Math.ceil((Number(e.dataset.until) - Date.now()) / 1000)); }); }, 500);
  document.addEventListener("toggle", ev => { const d = ev.target; if (d && d.dataset && d.dataset.mxdet) open1 = d.open ? d.dataset.mxdet : ""; if (d && d.dataset && d.dataset.mxsetup) setupOpen = d.open; }, true);
  document.addEventListener("click", async ev => {
    const b = ev.target.closest && ev.target.closest("[data-mx]"); if (!b || !C || !C.cls) return;
    const [a, x, y] = b.dataset.mx.split(":"), M = Object.assign({}, music(C.cls));
    const words = () => { document.querySelectorAll("[data-mxf]").forEach(e => { M[e.dataset.mxf] = String(e.value || "").trim().slice(0, 400); }); if (M.link && !safeUrl(M.link)) M.link = "https://" + M.link.replace(/^\/+/, ""); };
    if (a === "msave" || a === "mnew") { const was = music(C.cls), wasDay = String(was.id || "").slice(0, 10), pd = prepIso(C.cls); words();
      const changed = M.song !== (was.song || "") || M.artist !== (was.artist || ""), up = {};
      if (a === "mnew" || !M.id || wasDay < pd || changed && wasDay !== pd) M.id = pd + "-" + nid();
      if (changed) { M.mine = true; if (was.q && M.link === (was.link || "")) M.link = ""; if (was.q && was.q.song) { const Q = songQ(C.cls); const k = Q.findIndex(z => (Number(z.d) || 0) === (Number(was.q.d) || 0)); Q.splice(k < 0 ? Q.length : k, 0, was.q); up["mmx.songQ"] = Q; } delete M.q; }
      up["mmx.music"] = M; const dl = String(M.id).slice(0, 10);
      return C.save(up, "\u{1F3B5} Saved for " + (dl === azToday() ? "today" : WD[wdOfIso(dl)]) + (changed && was.q && was.q.song ? ". \u201C" + was.q.song + "\u201D went back to the top of its day." : ".")); }
    if (a === "wnotext") return C.save({ "mmx.warm.noText": !!b.checked }, b.checked ? "\u{1F64B} The question comes from your background picture." : "\u{1F64B} Your typed question is back.");
    if (a === "wbgdel") { if (C.remove) await C.remove("mx-warm"); return C.save({ "mmx.warm.bg": 0 }, "Background removed."); }
    if (a === "wsave") { const p = {}, k = {}; document.querySelectorAll("[data-mxw]").forEach(e => { p[e.dataset.mxw] = String(e.value || "").trim().slice(0, 140); }); document.querySelectorAll("[data-mxk]").forEach(e => { k[e.dataset.mxk] = e.value; }); return C.save({ "mmx.warm.k": k }, "\u{1F64B} Saved."); }
    if (a === "sadd" || a === "sno") { const x = (lastStudents || []).find(y => y.id === b.dataset.mx.split(":")[1]); if (!x || !x.songReq) return; const seen = Object.assign({}, songSeen(C.cls), { [x.id]: x.songReq.at });
      if (a === "sno") return C.save({ "mmx.songSeen": seen }, "\u2716 Request removed (the student won\u2019t see that).");
      return C.save({ "mmx.songSeen": seen, "mmx.songQ": songQ(C.cls).concat([{ song: String(x.songReq.song).slice(0, 60), artist: String(x.songReq.artist || "").slice(0, 60), by: firstName(x), sid: x.id, d: Number(x.songReq.d) || 0 }]) }, "\u2705 Added to the line-up."); }
    if (a === "squp" || a === "sqdown" || a === "sqdel") { const Q = songQ(C.cls), i = Number(x); if (a === "sqdel") Q.splice(i, 1); else { const d = Number((Q[i] || {}).d) || 0, same = Q.map((z, k) => [z, k]).filter(([z]) => (Number(z.d) || 0) === d).map(([, k]) => k), at = same.indexOf(i), j = same[a === "squp" ? at - 1 : at + 1]; if (j == null) return; [Q[i], Q[j]] = [Q[j], Q[i]]; } return C.save({ "mmx.songQ": Q }); }
    if (a === "sqmine") { const song = val("#sqSong"); if (!song) return C.flash && C.flash("Type a song name first."); return C.save({ "mmx.songQ": songQ(C.cls).concat([{ song: song.slice(0, 60), artist: val("#sqArtist").slice(0, 60), by: val("#sqBy").slice(0, 40), d: Number(val("#sqCat")) || 0, link: fixLink(val("#sqLink")) }]) }, "\u2795 Added to the line-up."); }
    if (a === "sqlink") { const Q = songQ(C.cls), i = Number(x); if (!Q[i]) return; Q[i] = Object.assign({}, Q[i], { link: fixLink(val("#sql-" + i)) }); return C.save({ "mmx.songQ": Q }, Q[i].link ? "\u{1F517} Link saved for \u201C" + Q[i].song + "\u201D." : "Link removed."); }
    if (a === "snext") return useNext(C.cls, prepIso(C.cls), "\u{1F3B5} Next song loaded. Add its link!");
    if (a === "ptsave") { const t = {}; document.querySelectorAll("[data-mxpt]").forEach(e => { t[e.dataset.mxpt] = String(e.value || "").trim().slice(0, 40); }); return C.save({ "mmx.pmThemes": t }, "\u{1F3AC} Afternoon themes saved."); }
    if (a === "mplay") { C.save({ "mmx.music.pl": Date.now() }); return; }   // the link still opens; students' 30 seconds start now
    if (a === "wclue") return C.save({ "mmx.warm.pi": { d: warmDay(C.cls), i: Math.max(0, Number(x) || 0) } });
    if (a === "wsent") { const e = document.querySelector('[data-mxsent="' + x + '"]'); return C.save({ ["mmx.warm.s." + x]: String((e && e.value) || "").trim().slice(0, 160) }, "\u270F\uFE0F " + WD[Number(x)] + "\u2019s sentence saved."); }
    if (a === "wkdel") { if (C.removeWeek) await C.removeWeek("wk-" + x); return C.flash && C.flash("Picture removed."); }
    if (a === "wreveal") return C.save({ "mmx.warm.rv": warmDay(C.cls) }, "\u{1F440} The answer is on the big screen.");
    if (a === "wunreveal") return C.save({ "mmx.warm.rv": "" }, "\u21A9\uFE0F Back to the question.");
    if (a === "whide") { const h = {}, d = warmDay(C.cls); Object.entries(mx(C.cls).warmHide || {}).forEach(([k, v]) => { if (v === d) h[k] = v; }); if (h[x]) delete h[x]; else h[x] = d; return C.save({ "mmx.warmHide": h }); }
    if (a === "ssave" || a === "sup" || a === "sdown" || a === "sdel") {
      let L = slidesOf(C.cls).map(s => Object.assign({}, s));
      document.querySelectorAll("[data-mxsl]").forEach(e => { const [f, id] = e.dataset.mxsl.split(":"), s = L.find(z => z.id === id); if (!s) return; let v = String(e.value || "").trim().slice(0, 400); if (f === "link" && v && !safeUrl(v)) v = "https://" + v.replace(/^\/+/, ""); s[f] = v; });
      const i = L.findIndex(s => s.id === x);
      if (a === "sup" && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]];
      if (a === "sdown" && i >= 0 && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]];
      if (a === "sdel") { if (!confirm("Delete this slide?")) return; L = L.filter(s => s.id !== x); if (C.remove) C.remove("mx-" + x); }
      return C.save({ "mmx.slides": L }, a === "ssave" ? "\u{1F5BC}️ Slides saved." : "");
    }
    if (a === "vadd") { const u = val("#mxvu-" + x), t = val("#mxvt-" + x); if (!u) return C.flash("Paste a video link first."); const url = safeUrl(u) || "https://" + u.replace(/^\/+/, "");
      const V = Object.assign({ am: [], pm: [] }, mx(C.cls).vid || {}); V[x] = (V[x] || []).concat([{ id: nid(), url, t: t.slice(0, 60) }]); return C.save({ "mmx.vid": V }, "\u{1F3AC} Video added."); }
    if (a === "vdel" || a === "vup" || a === "vdown" || a === "vclear") {
      const V = Object.assign({ am: [], pm: [] }, mx(C.cls).vid || {}), L = (V[x] || []).slice(), i = L.findIndex(v => v.id === y);
      if (a === "vdel") L.splice(i, 1); if (a === "vup" && i > 0) [L[i - 1], L[i]] = [L[i], L[i - 1]]; if (a === "vdown" && i >= 0 && i < L.length - 1) [L[i + 1], L[i]] = [L[i], L[i + 1]];
      if (a === "vclear") { if (!confirm("Remove all " + (x === "am" ? "morning" : /^pm\d$/.test(x) ? WD[Number(x.slice(2))] + " afternoon" : "afternoon") + " videos?")) return; L.length = 0; }
      V[x] = L; return C.save({ "mmx.vid": V });
    }
  });
  document.addEventListener("change", async ev => {
    const t0 = ev.target; if (t0 && t0.dataset && t0.dataset.mxwk && C && C.uploadWeek && t0.files && t0.files[0]) { const f = t0.files[0], k = t0.dataset.mxwk; t0.value = "";
      try { await C.uploadWeek(f, "wk-" + k); if (k.startsWith("a")) await C.save({ "mmx.warm.rv": "" }); C.flash("\u{1F5BC}\uFE0F " + WD[Number(k.split("-")[1])] + (k.startsWith("q") ? " question" : " answer") + " picture saved.", true); } catch (e) { C.flash("Couldn\u2019t save that picture \u2014 " + (e.code || e.message)); } return; }
    const t = ev.target; if (!t || !t.dataset || !t.dataset.mxup || !C || !t.files || !t.files[0]) return;
    const k = t.dataset.mxup, f = t.files[0]; t.value = "";
    try {
      if (k === "warmans") { await C.upload(f, "mx-warmans", 1600); return C.save({ "mmx.warm.abg": Date.now(), "mmx.warm.rv": "" }, "\u{1F5BC}\uFE0F Answer picture saved. Tap Reveal when you\u2019re ready."); }
      if (k === "warm") { await C.upload(f, "mx-warm", 1600); return C.save({ "mmx.warm.bg": Date.now() }, "\u{1F5BC}\uFE0F Warm-up background saved."); }
      if (k === "music") { await C.upload(f, "mx-music", 1400); return C.save({ "mmx.music.bg": Date.now() }, "\u{1F5BC}️ Background saved."); }
      if (k === "new") { const id = nid(); await C.upload(f, "mx-" + id, 1600); return C.save({ "mmx.slides": slidesOf(C.cls).concat([{ id, link: "", label: "" }]) }, "\u{1F5BC}️ Slide added."); }
      await C.upload(f, "mx-" + k, 1600); C.flash("\u{1F4F7} Picture saved.", true);
    } catch (e) { C.flash("Couldn’t save that picture — " + (e.code || e.message)); }
  });
}

/* ---------- 🧑‍🎓 the student page: the pop-up for these steps ---------- */
function whead() { const bg = S0 && S0.pics && S0.pics["mx-warm"];
  const q = warmPrompt(S0.cls);
  if (!q) return bg ? '<div class="mxwhead pic"><span class="mxwtag">\u{1F64B} WARM-UP</span><img src="' + bg + '" alt="Today\u2019s warm-up question"></div>'
    : '<div class="mxwhead"><span class="mxwtag">\u{1F64B} WARM-UP</span><h2>Look at the big screen for today\u2019s question!</h2></div>';
  return '<div class="mxwhead' + (bg ? " hasbg" : "") + '"' + (bg ? ' style="background-image:url(' + bg + ')"' : "") + '><span class="mxwtag">\u{1F64B} WARM-UP</span><h2>' + esc(q) + "</h2></div>"; }
let rateTimer = 0;
let sRoot = null, sKey = "", sDone = {}, draft = { e: "", t: "" }, S0 = null;
function sClose() { if (sRoot) sRoot.remove(); sRoot = null; sKey = ""; }
// o = { cls, st, step (the guided step or null), pics, patch(fields) }
export function mxStudentSync(o) {
  S0 = o || {};
  const step = S0.step, st = S0.st, cls = S0.cls;
  if (!step || !st || !cls) { fsVoteSync(null); brStudentSync(null); return sClose(); }
  if (step.k === "fsvote") { sClose(); fsVoteSync(S0); return; } else fsVoteSync(null);
  if (step.k === "bracket") { sClose(); brStudentSync(S0); return; } else brStudentSync(null);
  let key = step.k + ":" + (step.sid || step.vid || "") + ":" + (step.k === "music" ? (music(cls).id || "") + ":" + rateOpenAt(cls) : "");
  if (step.k === "slide") { const s = slidesOf(cls).find(x => x.id === step.sid); if (!s || !safeUrl(s.link)) return sClose(); key += s.link; }
  if (!["music", "warm", "slide", "video"].includes(step.k) || sDone[key]) return sClose();
  const mine = step.k === "music" ? (st.mv && st.mv.id === music(cls).id ? st.mv.s : 0) : step.k === "warm" ? (st.wa && st.wa.id === azToday() ? st.wa : null) : null;
  const sig = key + "|" + JSON.stringify(mine) + "|" + (step.k === "music" ? !!(S0.pics || {})["mx-music"] : step.k === "warm" ? azToday() + ":" + String((S0.pics || {})["mx-warm"] || "").length + String((S0.pics || {})["mx-warm"] || "").slice(-24) + warmPrompt(cls) + warmKind(cls) + warmSentence(cls) : "");
  if (sRoot && sKey === sig) return;
  const focus = document.activeElement && document.activeElement.id === "mxwt", fbox = document.activeElement && document.activeElement.classList && document.activeElement.classList.contains("mxwb") ? document.activeElement.dataset.bi : null;
  if (sRoot && step.k === "warm" && (focus || fbox != null)) return;   // don't redraw while they're typing
  sKey = sig;
  if (!sRoot) { sRoot = document.createElement("div"); sRoot.id = "mxroot"; document.body.appendChild(sRoot); }
  let h = "";
  if (step.k === "music") {
    const openAt = rateOpenAt(cls), wait = openAt ? Math.ceil((openAt - Date.now()) / 1000) : 0;
    if (wait > 0) { clearTimeout(rateTimer); rateTimer = setTimeout(() => { sKey = ""; mxStudentSync(S0); }, Math.min(wait, 31) * 1000 + 150); }
    h = '<div class="mxsbox mxsmusic">' + musicSlide(cls, S0.pics, '<div class="mxvote' + (wait > 0 ? " locked" : "") + '">' + [1, 2, 3, 4, 5].map(i => '<button class="mxstar' + (mine >= i ? " on" : "") + '" data-mxs="' + i + '" aria-label="' + i + ' stars"' + (wait > 0 ? " disabled" : "") + ">★</button>").join("") + "</div>" +
      (wait > 0 ? '<p class="mxthanks mxwait">\u{1F3A7} Listen first! You can rate it in <b class="mxcount" data-until="' + openAt + '">' + wait + "</b> seconds.</p>"
        : mine ? '<p class="mxthanks">\u{1F389} You gave it ' + mine + " star" + (mine === 1 ? "" : "s") + "! Tap to change.</p>" : '<p class="mxthanks">Tap a star to vote!</p>')) +
      '<button class="btn mxsclose" data-mxs="close">' + (mine ? "Done" : "Close") + "</button></div>";
  } else if (step.k === "warm") {
    const K = warmKind(cls);
    if (K === "zoom") h = '<div class="mxsbox mxswarm">' + whead() + '<div class="mxzoom">\u{1F4AC}</div><h2 style="margin:4px 0;">Answer in our Zoom chat!</h2><p class="mxthanks">Type your answer in the Zoom chat today.</p><button class="btn" data-mxs="close">OK!</button></div>';
    else if (mine && (!draft.edit || K === "guess")) h = '<div class="mxsbox mxswarm">' + whead() + '<div class="mxsent">' + (mine.e ? "<span>" + esc(mine.e) + "</span>" : "") + (mine.t ? "<i>" + (K === "blank" && nBlanks(warmSentence(S0.cls)) > 1 ? filledHTML(warmSentence(S0.cls), mine.t) : esc(mine.t)) + "</i>" : "") + '</div><p class="mxthanks">✅ ' + (K === "guess" ? "Your guess is in! (Just 1 guess.)" : "Sent! Look for it on the big screen.") + "</p>" +
      '<div class="row" style="gap:8px;justify-content:center;">' + (K === "guess" ? "" : '<button class="btn ghost" data-mxs="wedit">✏️ Change it</button>') + '<button class="btn" data-mxs="close">Done</button></div></div>';
    else if (K === "blank" && nBlanks(warmSentence(S0.cls)) > 1) { const n = nBlanks(warmSentence(S0.cls)), v = draft.b || String(draft.t || "").split(" / "), all = Array.from({ length: n }, (_, i) => String(v[i] || "").trim()).every(Boolean);
      h = '<div class="mxsbox mxswarm">' + whead() + '<p class="mxthanks">\u270F\uFE0F Fill in the ' + n + ' blanks:</p><p class="mxsent mxsentbox">' + boxesHTML(warmSentence(S0.cls), v) + "</p>" +
        '<div class="row" style="gap:8px;justify-content:center;margin-top:10px;"><button class="btn gold" data-mxs="wsend"' + (all ? "" : " disabled") + '>\u{1F4E8} Send it!</button><button class="btn ghost" data-mxs="close">Later</button></div></div>'; }
    else h = '<div class="mxsbox mxswarm">' + whead() + (K === "emoji" ? '<div class="mxemo">' + EMO.map(e => '<button class="' + (draft.e === e ? "on" : "") + '" data-mxe="' + e + '">' + e + "</button>").join("") + "</div>" : '<p class="mxthanks">' + (K === "blank" ? (warmSentence(S0.cls) ? "\u270F\uFE0F Fill in the blank:</p><p class=\"mxsent\">" + blankHTML(warmSentence(S0.cls)) : "\u270F\uFE0F Look at the big screen and fill in the blank!") : "\u{1F914} You get ONE guess. Make it count!") + "</p>") +
      '<input id="mxwt" maxlength="60" placeholder="' + (K === "emoji" ? "Pick an emoji, or type a few words" : K === "blank" ? "Type the missing word(s)" : "Type your guess") + '" value="' + esc(draft.t) + '" autocomplete="off"><div class="row" style="gap:8px;justify-content:center;margin-top:10px;"><button class="btn gold" data-mxs="wsend"' + (draft.e || draft.t ? "" : " disabled") + ">\u{1F4E8} " + (K === "guess" ? "Lock in my guess!" : "Send it!") + '</button><button class="btn ghost" data-mxs="close">Later</button></div></div>';
  } else if (step.k === "slide") {
    const s = slidesOf(cls).find(x => x.id === step.sid);
    h = '<div class="mxsbox mxslink"><div class="mxlic">\u{1F517}</div><h2>' + esc(s.label || "Your teacher shared a link!") + '</h2><a class="btn gold mxgo" href="' + esc(safeUrl(s.link)) + '" target="_blank" rel="noopener" data-mxs="went">Go to this link ➔</a><button class="btn ghost mxsclose" data-mxs="close">Close</button></div>';
  } else if (step.k === "video") {
    h = '<div class="mxsbox mxslook"><div class="mxeyes">\u{1F440}</div><h2>Look at the teacher’s screen!</h2><p>We’re watching a video together.</p></div>';
  }
  sRoot.innerHTML = '<div class="mxsdim"></div>' + h;
  sRoot.dataset.k = step.k;
}
if (typeof document !== "undefined") {
  document.addEventListener("input", ev => { if (ev.target && ev.target.classList && ev.target.classList.contains("mxwb")) {
      const L = [...document.querySelectorAll(".mxwb")]; draft.b = L.map(x => x.value); draft.t = draft.b.map(x => x.trim().replace(/\//g, "-")).join(" / ");
      const b = document.querySelector('[data-mxs="wsend"]'); if (b) b.disabled = !draft.b.every(x => x.trim()); return; }
    if (ev.target && ev.target.id === "mxwt") { draft.t = ev.target.value; const b = document.querySelector('[data-mxs="wsend"]'); if (b) b.disabled = !(draft.e || draft.t.trim()); } });
  document.addEventListener("click", async ev => {
    const e = ev.target.closest && ev.target.closest("[data-mxe]"); if (e && S0) { draft.e = draft.e === e.dataset.mxe ? "" : e.dataset.mxe; sKey = ""; mxStudentSync(S0); return; }
    const b = ev.target.closest && ev.target.closest("[data-mxs]"); if (!b || !S0 || !S0.step) return;
    const a = b.dataset.mxs, cls = S0.cls;
    if (a === "close" || a === "went") { const k = Object.keys(sDone); sDone[sKey.split("|")[0]] = 1; sClose(); return; }
    if (a === "wedit") { draft = { e: (S0.st.wa || {}).e || "", t: (S0.st.wa || {}).t || "", b: String((S0.st.wa || {}).t || "").split(" / "), edit: true }; sKey = ""; mxStudentSync(S0); return; }
    if (a === "wsend" && warmKind(cls) === "guess" && S0.st.wa && S0.st.wa.id === azToday()) return;   // one guess only
    if (a === "wsend") { const t = String(draft.t || "").replace(/[<>]/g, "").trim().slice(0, 80), wa = { id: azToday(), e: draft.e, t, at: new Date().toISOString() };
      if (!wa.e && !wa.t) return; S0.st.wa = wa; draft = { e: "", t: "" }; sKey = ""; mxStudentSync(S0); if (S0.patch) S0.patch({ wa }); return; }
    const n = Number(a); if (n >= 1 && n <= 5 && rateOpenAt(cls) > Date.now()) return;   // still listening
    if (n >= 1 && n <= 5) { const mv = { id: music(cls).id || "x", s: n }; S0.st.mv = mv; sKey = ""; mxStudentSync(S0); if (S0.patch) S0.patch({ mv }); }
  });
}
