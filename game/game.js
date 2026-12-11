// "Catch Javier": DOM, timers and effects. The rules live in game-logic.js (tested).
// "Atrapa a Javier": DOM, temporizadores y efectos. Las reglas están en game-logic.js (con tests).
import {
  CAUGHT_FACE,
  JAVIER_FACES,
  nextFace,
  GAME_SECONDS,
  HOLES,
  MAX_DAMAGE,
  MAX_GLITCH,
  CERTIFICATE_SCORE_KEY,
  earnsCertificate,
  catchJavier,
  challengeResult,
  createGame,
  glitchLevel,
  hitResult,
  hitTeammate,
  holeForKey,
  javierEscaped,
  missHit,
  nextCharacter,
  parseChallenge,
  parseRecord,
  rank,
  shareText,
  showTime,
  tick,
} from "./game-logic.js";
import { bindSoundToggle, createSound } from "../shared/sound.js";
import { $, createScheduler, el, pick, rand, safeStorage } from "../shared/utils.js";
import { initLang, t } from "../shared/lang.js";

initLang();

const RECORD_KEY = "jv-catch-record";
const CAUGHT_VISIBLE_MS = 250;
const FEED_LINES = 4;

// Each character has a different face, tag and border, so colour is never the only cue.
// Cada personaje tiene cara, etiqueta y borde distintos: el color nunca es la única pista.
const CHARACTERS = {
  javier: {
    tag: "JAVIER",
    label: "Javier!",
    lines: [
      "git push --force",
      "small fix 😎",
      "!important",
      "Friday deploy 🚀",
      "rm -rf tests/",
      "works on my machine",
    ],
  },
  teammate: {
    face: "🧪",
    tag: "TEAM",
    label: "teammate",
    lines: ["Writing tests ✅", "Code review 👀", "Fixing Javier's bug", "Reading the docs 📚"],
  },
};
const CAUGHT_LINES = [
  { en: "Caught!", es: "¡Pillado!" },
  { en: "Blocked!", es: "¡Bloqueado!" },
  { en: "PR rejected", es: "PR rechazada" },
  { en: "Not today", es: "Hoy no" },
];

const RANKS = {
  legend: {
    title: { en: "🏆 Javier hunter", es: "🏆 Cazador de Javieres" },
    text: {
      en: "Production is safe. The team owes you a coffee.",
      es: "Producción está a salvo. El equipo te debe un café.",
    },
  },
  senior: {
    title: { en: "🛡️ Senior reviewer", es: "🛡️ Revisor sénior" },
    text: { en: "Javier barely got through.", es: "Javier casi no ha pasado." },
  },
  junior: {
    title: { en: "🐣 Junior reviewer", es: "🐣 Revisor junior" },
    text: { en: "Some pushes got through. Check main.", es: "Algunos push han pasado. Revisa main." },
  },
  intern: {
    title: { en: "☕ Intern", es: "☕ Becario" },
    text: { en: "Javier deployed while you were getting coffee.", es: "Javier desplegó mientras ibas a por café." },
  },
  down: {
    title: { en: "💀 PRODUCTION IS DOWN", es: "💀 PRODUCCIÓN CAÍDA" },
    text: { en: "Javier won. 500 Internal Server Error.", es: "Javier ha ganado." },
  },
};

const ui = {
  board: $("#board"),
  score: $("#score"),
  time: $("#time"),
  damage: $("#damage"),
  damageBar: $("#damage-bar"),
  combo: $("#combo"),
  record: $("#record"),
  start: $("#start"),
  overlay: $("#overlay"),
  result: $("#result"),
  feed: $("#feed"),
  alert: $("#alert"),
  share: $("#share"),
  shareHint: $("#share-hint"),
  challenge: $("#challenge"),
  glitch: $("#glitch"),
};

// What Javier says at each level / Lo que dice Javier en cada nivel.
const GLITCH_MESSAGES = [
  { en: "🔤 Javier: “Comic Sans is more readable.”", es: "🔤 Javier: “La Comic Sans se lee mejor.”" },
  { en: "🙃 Javier: “It's not crooked, it's dynamic.”", es: "🙃 Javier: “No está torcido, es dinámico.”" },
  { en: "🌈 Javier: “I've improved the colours.”", es: "🌈 Javier: “He mejorado los colores.”" },
  { en: "📳 Javier: “It's a responsive animation.”", es: "📳 Javier: “Es una animación responsive.”" },
  {
    en: "💀 Javier: “Tests are optional. I've deleted them.”",
    es: "💀 Javier: “Los tests son opcionales. Los he borrado.”",
  },
  { en: "🧨 Javier: “I fixed the layout with a margin.”", es: "🧨 Javier: “Arreglé la maquetación con un margen.”" },
  { en: "💻 Javier: “It works if you don't look at it.”", es: "💻 Javier: “Funciona si no lo miras.”" },
  { en: "☠️ Javier: “Production is just a suggestion.”", es: "☠️ Javier: “Producción es solo una sugerencia.”" },
];

const CHALLENGE_VERDICTS = {
  beaten: { en: "🏆 Challenge beaten!", es: "🏆 ¡Reto superado!" },
  tie: { en: "🤝 Exact tie. Rematch?", es: "🤝 Empate exacto. ¿Revancha?" },
  lost: { en: "😤 Not this time. Try again?", es: "😤 Esta vez no. ¿Otra?" },
};

const store = safeStorage(() => localStorage);
const timers = createScheduler();
const holes = [];
let game = createGame();
let record = parseRecord(store.get(RECORD_KEY));
let certificateScore = parseRecord(store.get(CERTIFICATE_SCORE_KEY));
const challenge = parseChallenge(location.search);
const sound = createSound();

// ----- Board / Tablero -----

function buildBoard() {
  for (let i = 0; i < HOLES; i++) {
    const name = `prod-0${i + 1}`;
    const label = t({ en: `Server ${name}`, es: `Servidor ${name}` });
    const face = el("span", { class: "who", "aria-hidden": "true" });
    const bonk = el("span", { class: "bonk", "aria-hidden": "true" }, "💥 BONK");
    const tag = el("span", { class: "tag", "aria-hidden": "true" });
    const bubble = el("span", { class: "bubble", "aria-hidden": "true" });
    const button = el(
      "button",
      { type: "button", class: "hole", "aria-label": label },
      tag,
      face,
      bonk,
      bubble,
      el("span", { class: "server", "aria-hidden": "true" }, name),
    );
    button.disabled = true;
    button.addEventListener("click", () => hit(i));
    ui.board.append(button);
    holes.push({ button, face, tag, bubble, label, name, who: null, timer: null });
  }
}

// Animated images can't be paused with CSS, so reduced motion gets the plain emoji.
// Las imágenes animadas no se pueden parar con CSS: con movimiento reducido, el emoji normal.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const faceUrl = (face) => `../assets/emoji/${face.name}.webp`;
let lastFace = -1;

function showFace(hole, face) {
  if (calm) return (hole.face.textContent = face.text);
  const image = el("img", { src: faceUrl(face), alt: "", width: "72", height: "72", decoding: "async" });
  image.addEventListener("error", () => (hole.face.textContent = face.text));
  hole.face.replaceChildren(image);
}

/** Loads every face before the game starts, so none arrives late. / Carga todas las caras antes de jugar. */
function preloadFaces() {
  if (calm) return;
  for (const face of [...JAVIER_FACES, CAUGHT_FACE]) new Image().src = faceUrl(face);
}

function hide(hole) {
  clearTimeout(hole.timer);
  hole.who = null;
  hole.button.classList.remove("up", "javier", "teammate", "caught");
  hole.button.setAttribute("aria-label", hole.label);
}

function popUp() {
  const free = holes.filter((hole) => !hole.who);
  if (!free.length || game.over) return;
  const hole = pick(free);
  const who = nextCharacter();
  const character = CHARACTERS[who];

  hole.who = who;
  if (who === "javier") {
    lastFace = nextFace(lastFace);
    showFace(hole, JAVIER_FACES[lastFace]);
  } else {
    hole.face.textContent = "🧪";
  }
  hole.tag.textContent = character.tag;
  hole.bubble.textContent = pick(character.lines);
  hole.button.classList.add("up", who);
  hole.button.setAttribute(
    "aria-label",
    `${hole.label} · ${t(who === "javier" ? { en: "Javier", es: "Javier" } : { en: "teammate", es: "compañero" })}`,
  );
  if (who === "javier") ui.alert.textContent = `Javier: ${hole.name}`;

  hole.timer = setTimeout(() => {
    if (hole.who === "javier") {
      sound.play("push");
      apply(javierEscaped(game));
      say(t({ en: `💥 Javier pushed to ${hole.name}!`, es: `💥 ¡Javier ha hecho push en ${hole.name}!` }));
      flash();
    }
    hide(hole);
  }, showTime(game.timeLeft));
}

function hit(index) {
  const hole = holes[index];
  if (game.over) return;

  const result = hitResult(hole.who);
  if (result === "catch") {
    apply(catchJavier(game));
    // Each combo step sounds a little higher. / Cada paso del combo suena un poco más agudo.
    sound.play("catch", { pitch: 1 + Math.min(game.combo - 1, 8) * 0.06 });
    hole.who = "caught";
    hole.bubble.textContent = t(pick(CAUGHT_LINES));
    hole.button.classList.add("caught");
    showFace(hole, CAUGHT_FACE);
    clearTimeout(hole.timer);
    hole.timer = setTimeout(() => hide(hole), CAUGHT_VISIBLE_MS);
  } else if (result === "penalty") {
    sound.play("wrong");
    // Said first, so Javier's glitch message (from apply) ends up on top.
    // Se dice antes, para que el mensaje de Javier (de apply) quede encima.
    say(t({ en: "😬 That was a teammate!", es: "😬 ¡Era un compañero!" }));
    apply(hitTeammate(game));
    flash();
    hide(hole);
  } else if (result === "miss") {
    sound.play("wrong");
    say(t({ en: "🙈 Missed! Nobody there.", es: "🙈 ¡Fallo! Ahí no había nadie." }));
    apply(missHit(game));
    flash();
  }
}

// ----- Screen / Pantalla -----

function say(text) {
  ui.feed.prepend(el("li", {}, text));
  while (ui.feed.children.length > FEED_LINES) ui.feed.lastElementChild.remove();
}

function flash() {
  ui.board.classList.remove("flash-bad");
  void ui.board.offsetWidth; // restart the animation / reinicia la animación
  ui.board.classList.add("flash-bad");
}

let shownGlitch = 0;

/** Breaks the page a bit more when the level goes up. / Rompe un poco más la página al subir de nivel. */
// Levels add up: at level 4 the page has glitch-1 … glitch-4, so the CSS stays short.
// Los niveles se suman: en el nivel 4 la página tiene glitch-1 … glitch-4, así el CSS es corto.
function setGlitchClasses(level) {
  for (let i = 1; i <= MAX_GLITCH; i++) document.documentElement.classList.toggle(`glitch-${i}`, i <= level);
}

// ----- Debris: error windows and cracks that pile up / Restos: ventanas de error y grietas que se acumulan -----
// One per level. They never block the board (pointer-events: none) and go away as you repair.
// Una por nivel. Nunca bloquean el tablero (pointer-events: none) y se van al reparar.

const ERROR_WINDOWS = [
  { en: "Merge conflict in: EVERYTHING", es: "Conflicto de merge en: TODO" },
  { en: "Segmentation fault (core dumped)", es: "Violación de segmento (core volcado)" },
  { en: "Tests not found. Were there any?", es: "No se encuentran los tests. ¿Había?" },
  { en: "undefined is not a function", es: "undefined no es una función" },
  { en: "CSS: 4,382 !important rules", es: "CSS: 4.382 reglas !important" },
  { en: "Production is on fire. Ignore?", es: "Producción arde. ¿Ignorar?" },
  { en: "Javier pushed again.", es: "Javier ha vuelto a hacer push." },
];
const debris = el("div", { class: "debris", "aria-hidden": "true" });
document.body.append(debris);

function errorWindow(level) {
  return el(
    "div",
    { class: "error-window", "--x": `${rand(0, 70)}vw`, "--y": `${rand(5, 75)}vh`, "--r": `${rand(-12, 12)}deg` },
    el("b", {}, "⚠️ javier.exe"),
    el("span", {}, t(ERROR_WINDOWS[(level - 1) % ERROR_WINDOWS.length])),
  );
}

function crack() {
  return el("div", {
    class: "crack",
    "--x": `${rand(0, 85)}vw`,
    "--y": `${rand(0, 80)}vh`,
    "--r": `${rand(0, 360)}deg`,
  });
}

/** Keeps one error window and one crack per level. / Mantiene una ventana y una grieta por nivel. */
function renderDebris(level) {
  while (debris.children.length > level * 2) debris.lastElementChild.remove();
  while (debris.children.length < level * 2) {
    const next = debris.children.length / 2 + 1;
    debris.append(crack(), errorWindow(next));
  }
}

function renderGlitch() {
  const level = glitchLevel(game);
  if (level === shownGlitch) return;
  setGlitchClasses(level);
  renderDebris(level);
  document.body.classList.remove("glitch-hit");
  void document.body.offsetWidth; // restart the hit animation / reinicia la animación del golpe
  if (level > shownGlitch) document.body.classList.add("glitch-hit");
  if (level > shownGlitch) {
    say(t(GLITCH_MESSAGES[level - 1]));
    sound.play("glitch");
  } else {
    say(t({ en: "🔧 Page repaired a bit. Keep going!", es: "🔧 Página un poco reparada. ¡Sigue así!" }));
    sound.play("ok");
    const page = ui.board.closest(".page");
    page.classList.remove("repaired");
    void page.offsetWidth;
    page.classList.add("repaired");
  }
  shownGlitch = level;
}

function render() {
  ui.glitch.textContent = game.glitch;
  for (const hole of holes) {
    hole.label = t({ en: `Server ${hole.name}`, es: `Servidor ${hole.name}` });
    const character = hole.who && hole.who !== "caught" ? CHARACTERS[hole.who] : null;
    hole.button.setAttribute(
      "aria-label",
      character
        ? `${hole.label} · ${t(character.label === "Javier!" ? { en: "Javier", es: "Javier" } : { en: "teammate", es: "compañero" })}`
        : hole.label,
    );
  }
  renderGlitch();
  ui.score.textContent = game.score;
  ui.time.textContent = game.timeLeft;
  ui.damage.textContent = `${game.damage}%`;
  ui.damageBar.value = game.damage;
  ui.combo.textContent = game.combo > 1 ? `x${game.combo} ${t({ en: "combo", es: "combo" })}` : "";
  ui.record.textContent = record;
  if (challenge !== null) {
    ui.challenge.textContent = t({
      en: `🎯 A friend scored ${challenge} points. Beat them!`,
      es: `🎯 Un amigo hizo ${challenge} puntos. ¡Supéralo!`,
    });
  }
  if (ui.shareHint.textContent) {
    ui.shareHint.textContent = t({
      en: "📋 Copied! Paste it to a friend.",
      es: "📋 ¡Copiado! Pégaselo a un amigo.",
    });
  }
  if (!game.over && ui.result.querySelector("h2")) {
    ui.result.replaceChildren(
      el("h2", {}, t({ en: "Ready?", es: "¿Listo?" })),
      el("p", {}, t({ en: "😈 JAVIER = hit him · 🧪 TEAM = don't", es: "😈 JAVIER = dale · 🧪 TEAM = no" })),
      el("p", {}, t({ en: "Mouse, touch or the numeric keypad 1-9.", es: "Ratón, toque o el teclado numérico 1-9." })),
      el(
        "p",
        { class: "glitch-warning" },
        t({
          en: "Hit a test or let Javier escape and the page breaks. Catch 3 in a row and it repairs itself.",
          es: "Si le das a un test o se te escapa Javier, la página se rompe. Pilla 3 seguidos y se repara.",
        }),
      ),
    );
  }
}

function apply(next) {
  game = next;
  render();
  if (game.over) end();
}

// ----- Game loop / Bucle de juego -----

function scheduleSpawn() {
  // Faster as time runs out / Más rápido según pasa el tiempo
  const delay = Math.max(320, 900 - (GAME_SECONDS - game.timeLeft) * 18);
  timers.after(delay, () => {
    popUp();
    if (!game.over && Math.random() < 0.25) popUp();
    if (!game.over) scheduleSpawn();
  });
}

function start() {
  timers.clear();
  preloadFaces();
  ui.share.hidden = true;
  ui.shareHint.textContent = "";
  game = createGame();
  shownGlitch = 0;
  setGlitchClasses(0);
  renderDebris(0);
  document.documentElement.classList.remove("down");
  ui.feed.replaceChildren();
  ui.overlay.hidden = true;
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = false;
  }
  render();
  say(t({ en: "🚨 Javier is online. Stop his pushes!", es: "🚨 Javier está conectado. ¡Para sus push!" }));
  holes[4].button.focus();
  sound.play("start");
  timers.every(1000, () => {
    apply(tick(game));
    if (!game.over && game.timeLeft <= 5) sound.play("tick");
  });
  scheduleSpawn();
}

function end(playSound = true) {
  timers.clear();
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = true;
  }

  const isRecord = game.score > record;
  if (isRecord) {
    record = game.score;
    store.set(RECORD_KEY, String(record));
  }

  const finalRank = rank(game);
  if (earnsCertificate(game.score) && game.score > certificateScore) {
    certificateScore = game.score;
    store.set(CERTIFICATE_SCORE_KEY, String(certificateScore));
  }
  // This is a local joke achievement, not real access control; users can edit browser storage.
  if (playSound) sound.play(finalRank === "down" ? "down" : finalRank === "legend" || isRecord ? "win" : "end");

  const { title, text } = RANKS[finalRank];
  const verdict = CHALLENGE_VERDICTS[challengeResult(game, challenge)];
  const certificateLink = earnsCertificate(game.score)
    ? el(
        "a",
        { class: "btn certificate-earned", href: "../certificate/" },
        t({ en: "🏅 You earned your certificate!", es: "🏅 ¡Te has ganado el certificado!" }),
      )
    : el(
        "p",
        { class: "certificate-locked" },
        t({
          en: `🔒 Certificate at 500 points. You scored ${game.score}.`,
          es: `🔒 Certificado a partir de 500 puntos. Has hecho ${game.score}.`,
        }),
      );
  const stats = `${game.score} ${t({ en: "points", es: "puntos" })} · ${game.caught} ${t({ en: "caught", es: "pillados" })} · ${game.escaped} pushes · ${t({ en: "best combo", es: "mejor combo" })} x${game.bestCombo}`;
  ui.result.replaceChildren(
    el("h2", {}, t(title)),
    el("p", {}, t(text)),
    el("p", {}, stats),
    isRecord && el("p", {}, t({ en: "⭐ New record!", es: "⭐ ¡Nuevo récord!" })),
    verdict && el("p", { class: "verdict" }, t(verdict)),
    certificateLink,
  );
  ui.share.hidden = false;
  ui.shareHint.textContent = "";
  ui.start.replaceChildren(
    "🔁 ",
    el("span", { lang: "en" }, "Play again"),
    el("span", { lang: "es" }, "Jugar otra vez"),
  );
  ui.overlay.hidden = false;
  ui.start.focus();
  ui.glitch.textContent = game.glitch;
  document.documentElement.classList.toggle("down", game.damage >= MAX_DAMAGE);
  render();
}

ui.start.addEventListener("click", start);

// ----- Share and challenge / Compartir y reto -----

async function share() {
  const text = shareText(game);
  try {
    if (navigator.share) {
      await navigator.share({ title: t({ en: "Catch Javier", es: "Atrapa a Javier" }), text });
      return;
    }
    await navigator.clipboard.writeText(text);
    ui.shareHint.textContent = t({ en: "📋 Copied! Paste it to a friend.", es: "📋 ¡Copiado! Pégaselo a un amigo." });
  } catch (error) {
    if (error?.name !== "AbortError") ui.shareHint.textContent = text;
  }
}

ui.share.addEventListener("click", share);

if (challenge !== null) {
  ui.challenge.textContent = t({
    en: `🎯 A friend scored ${challenge} points. Beat them!`,
    es: `🎯 Un amigo hizo ${challenge} puntos. ¡Supéralo!`,
  });
  ui.challenge.hidden = false;
}

bindSoundToggle($("#sound"), sound);

document.addEventListener("keydown", (event) => {
  // Don't steal browser shortcuts (Ctrl+1 switches tab) or repeat on a held key.
  // No robar atajos del navegador (Ctrl+1 cambia de pestaña) ni repetir con la tecla pulsada.
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !ui.overlay.hidden) return;
  const index = holeForKey(event.key);
  if (index !== null) hit(index);
});

buildBoard();
render();
document.addEventListener("langchange", () => {
  render();
  if (game.over) {
    end(false);
  } else {
    ui.start.replaceChildren("▶️ ", el("span", { lang: "en" }, "Start"), el("span", { lang: "es" }, "Empezar"));
  }
});
