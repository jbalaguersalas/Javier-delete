// "Catch Javier": DOM, timers and effects. The rules live in game-logic.js (tested).
// "Atrapa a Javier": DOM, temporizadores y efectos. Las reglas están en game-logic.js (con tests).
import {
  GAME_SECONDS,
  HOLES,
  MAX_DAMAGE,
  catchJavier,
  challengeResult,
  createGame,
  glitchLevel,
  hitResult,
  hitTeammate,
  holeForKey,
  javierEscaped,
  nextCharacter,
  parseChallenge,
  parseRecord,
  rank,
  shareText,
  showTime,
  tick,
} from "./game-logic.js";
import { bindSoundToggle, createSound } from "../shared/sound.js";
import { $, createScheduler, el, pick, safeStorage } from "../shared/utils.js";

const RECORD_KEY = "jv-catch-record";
const CERT_MIN_SCORE = 500;
const CERT_KEY = "jv-cert-score";
const FATALITY_DURATION_MS = 20_000;
const CAUGHT_VISIBLE_MS = 250;
const FEED_LINES = 4;

// SVG portrait faces encoded as data URIs (CSP allows img-src data:).
// Retratos SVG codificados como data URIs (el CSP permite img-src data:).
function svgUri(svg) {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const FACE_JAVIER = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">` +
    `<circle cx="40" cy="42" r="34" fill="#1a0505" opacity=".7"/>` +
    `<rect x="29" y="62" width="22" height="16" rx="5" fill="#c8703a"/>` +
    `<ellipse cx="40" cy="40" rx="27" ry="29" fill="#c8703a"/>` +
    `<ellipse cx="34" cy="24" rx="8" ry="6" fill="#d98048" opacity=".4"/>` +
    `<path d="M13 30Q11 10 25 8Q28 20 32 18Q35 6 40 8Q45 6 48 18Q52 20 55 8Q69 10 67 30" fill="#1a1a1a"/>` +
    `<path d="M13 30Q10 18 16 12" fill="#222"/>` +
    `<path d="M67 30Q70 18 64 12" fill="#222"/>` +
    `<path d="M17 31Q24 25 33 29" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M63 31Q56 25 47 29" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="26" cy="38" rx="9" ry="7" fill="#fff"/>` +
    `<ellipse cx="54" cy="38" rx="9" ry="7" fill="#fff"/>` +
    `<circle cx="26" cy="38" r="6" fill="#cc0000"/>` +
    `<circle cx="54" cy="38" r="6" fill="#cc0000"/>` +
    `<circle cx="26" cy="38" r="3" fill="#080000"/>` +
    `<circle cx="54" cy="38" r="3" fill="#080000"/>` +
    `<circle cx="28" cy="36" r="1.8" fill="#fff" opacity=".9"/>` +
    `<circle cx="56" cy="36" r="1.8" fill="#fff" opacity=".9"/>` +
    `<ellipse cx="26" cy="43" rx="10" ry="4" fill="#8a3d10" opacity=".45"/>` +
    `<ellipse cx="54" cy="43" rx="10" ry="4" fill="#8a3d10" opacity=".45"/>` +
    `<path d="M37 47Q40 52 43 47" stroke="#9a4a1a" stroke-width="2" fill="none"/>` +
    `<circle cx="37" cy="49" r="1.8" fill="#a05020" opacity=".5"/>` +
    `<circle cx="43" cy="49" r="1.8" fill="#a05020" opacity=".5"/>` +
    `<path d="M25 60Q32 68 55 60" stroke="#111" stroke-width="2" fill="none"/>` +
    `<path d="M27 59Q38 67 53 60Q43 64 38 63Q32 64 27 59Z" fill="#fff"/>` +
    `<line x1="34" y1="60" x2="34" y2="63" stroke="#ddd" stroke-width="1"/>` +
    `<line x1="40" y1="61" x2="40" y2="64" stroke="#ddd" stroke-width="1"/>` +
    `<line x1="46" y1="60" x2="46" y2="63" stroke="#ddd" stroke-width="1"/>` +
    `<circle cx="20" cy="52" r="1.5" fill="#6b3010" opacity=".6"/>` +
    `<circle cx="23" cy="57" r="1.5" fill="#6b3010" opacity=".6"/>` +
    `<circle cx="57" cy="52" r="1.5" fill="#6b3010" opacity=".6"/>` +
    `<circle cx="60" cy="57" r="1.5" fill="#6b3010" opacity=".6"/>` +
    `</svg>`,
);

const FACE_TEAMMATE = svgUri(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">` +
    `<circle cx="40" cy="42" r="34" fill="#051a0d" opacity=".7"/>` +
    `<rect x="29" y="62" width="22" height="16" rx="5" fill="#f5c4a0"/>` +
    `<ellipse cx="40" cy="40" rx="27" ry="29" fill="#f5c4a0"/>` +
    `<ellipse cx="34" cy="24" rx="9" ry="7" fill="#ffd5b0" opacity=".5"/>` +
    `<path d="M13 25Q14 8 30 7Q40 10 50 7Q66 8 67 25" fill="#5c3a10"/>` +
    `<path d="M14 24Q12 14 17 10" fill="#6b4518"/>` +
    `<path d="M66 24Q68 14 63 10" fill="#6b4518"/>` +
    `<path d="M28 9Q35 7 42 9" stroke="#8a5520" stroke-width="3" fill="none" opacity=".6"/>` +
    `<rect x="10" y="30" width="22" height="16" rx="8" fill="none" stroke="#2d3748" stroke-width="2.5"/>` +
    `<rect x="48" y="30" width="22" height="16" rx="8" fill="none" stroke="#2d3748" stroke-width="2.5"/>` +
    `<path d="M32 38Q40 35 48 38" stroke="#2d3748" stroke-width="2" fill="none"/>` +
    `<line x1="10" y1="38" x2="2" y2="41" stroke="#2d3748" stroke-width="2" stroke-linecap="round"/>` +
    `<line x1="70" y1="38" x2="78" y2="41" stroke="#2d3748" stroke-width="2" stroke-linecap="round"/>` +
    `<rect x="11" y="31" width="20" height="14" rx="7" fill="#3b82f6" opacity=".1"/>` +
    `<rect x="49" y="31" width="20" height="14" rx="7" fill="#3b82f6" opacity=".1"/>` +
    `<ellipse cx="21" cy="38" rx="7" ry="6" fill="#fff"/>` +
    `<ellipse cx="59" cy="38" rx="7" ry="6" fill="#fff"/>` +
    `<circle cx="21" cy="38" r="4.5" fill="#2563eb"/>` +
    `<circle cx="59" cy="38" r="4.5" fill="#2563eb"/>` +
    `<circle cx="21" cy="38" r="2" fill="#0a0a1a"/>` +
    `<circle cx="59" cy="38" r="2" fill="#0a0a1a"/>` +
    `<circle cx="23" cy="36" r="1.5" fill="#fff" opacity=".9"/>` +
    `<circle cx="61" cy="36" r="1.5" fill="#fff" opacity=".9"/>` +
    `<path d="M14 28Q21 24 28 27" stroke="#5c3a10" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
    `<path d="M66 28Q59 24 52 27" stroke="#5c3a10" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
    `<path d="M37 48Q40 52 43 48" stroke="#c99070" stroke-width="1.5" fill="none"/>` +
    `<path d="M22 57Q40 72 58 57" stroke="#5c3a10" stroke-width="2.5" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="13" cy="49" rx="7" ry="5" fill="#ff8fab" opacity=".25"/>` +
    `<ellipse cx="67" cy="49" rx="7" ry="5" fill="#ff8fab" opacity=".25"/>` +
    `<path d="M68 16L70 11L72 16L77 18L72 20L70 25L68 20L63 18Z" fill="#ffd700" opacity=".9"/>` +
    `</svg>`,
);

// Each character has a different face, tag and border, so colour is never the only cue.
// Cada personaje tiene cara, etiqueta y borde distintos: el color nunca es la única pista.
const CHARACTERS = {
  javier: {
    face: FACE_JAVIER,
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
    face: FACE_TEAMMATE,
    tag: "TEAM",
    label: "teammate / compañero",
    lines: ["Writing tests ✅", "Code review 👀", "Fixing Javier's bug", "Reading the docs 📚"],
  },
};
const CAUGHT_LINES = [
  "Caught! / ¡Pillado!",
  "Blocked! / ¡Bloqueado!",
  "PR rejected / PR rechazada",
  "Not today / Hoy no",
];

const RANKS = {
  legend: {
    title: "🏆 Javier hunter / Cazador de Javieres",
    text: "Production is safe. The team owes you a coffee. / Producción está a salvo. El equipo te debe un café.",
  },
  senior: { title: "🛡️ Senior reviewer", text: "Javier barely got through. / Javier casi no ha pasado." },
  junior: {
    title: "🐣 Junior reviewer",
    text: "Some pushes got through. Check main. / Algunos push han pasado. Revisa main.",
  },
  intern: {
    title: "☕ Intern / Becario",
    text: "Javier deployed while you were getting coffee. / Javier desplegó mientras ibas a por café.",
  },
  down: {
    title: "💀 PRODUCTION IS DOWN / PRODUCCIÓN CAÍDA",
    text: "Javier won. 500 Internal Server Error. / Javier ha ganado.",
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
  fatalityDialog: $("#fatality-dialog"),
  fatalityCountdown: $("#fatality-countdown"),
  damageContainer: $(".damage"),
};

// What Javier says each time the page breaks a bit more (level 1 to 5).
// Lo que dice Javier cada vez que la página se rompe un poco más (nivel 1 a 5).
const GLITCH_MESSAGES = [
  "🔤 Javier: “Comic Sans is more readable.” / “La Comic Sans se lee mejor.”",
  "🙃 Javier: “It's not crooked, it's dynamic.” / “No está torcido, es dinámico.”",
  "🌈 Javier: “I've improved the colours.” / “He mejorado los colores.”",
  "📳 Javier: “It's a responsive animation.” / “Es una animación responsive.”",
  "💀 Javier: “Tests are optional. I've deleted them.” / “Los tests son opcionales. Los he borrado.”",
];

// What we say when Javier is caught and the page gets repaired (one message per level repaired).
// Lo que decimos cuando pillamos a Javier y la página se repara (un mensaje por nivel reparado).
const REPAIR_MESSAGES = [
  "🔧 Javier captured! One level repaired. / ¡Javier pillado! Un nivel reparado.",
  "✅ Nice catch! Page recovering. / ¡Buen atrape! La página se recupera.",
  "🛡️ Javier stopped! Reverting damage. / ¡Javier detenido! Daño revertido.",
  "💪 Combo power! Fixing Javier's mess. / ¡Fuerza del combo! Arreglando el desastre.",
  "🏆 Outstanding! Full repair. / ¡Excepcional! Reparación total.",
];

const CHALLENGE_VERDICTS = {
  beaten: "🏆 Challenge beaten! / ¡Reto superado!",
  tie: "🤝 Exact tie. Rematch? / Empate exacto. ¿Revancha?",
  lost: "😤 Not this time. Try again? / Esta vez no. ¿Otra?",
};

const store = safeStorage(() => localStorage);
const timers = createScheduler();
const fatalityTimers = createScheduler();
const holes = [];

// Fake error popups shown during the fatality. / Falsos avisos de error durante el fatality.
const FATALITY_POPUPS = [
  "JAVIER_PUSHED_TO_MAIN · 500 Internal Server Error",
  "Merge conflict in: EVERYTHING",
  "git reset --hard HEAD~47 · 47 commits deleted",
  "FATAL: !important !important !important",
  "Segmentation fault · Source: Javier",
  "Warning: Comic Sans detected in production",
  "Critical: 2847 !important rules active",
  "ERROR: Tests deleted by rm -rf tests/",
  "Database: DROP TABLE users · by Javier (accidental)",
  "Friday 17:59 · deploy started · no rollback plan",
];
let game = createGame();
let record = parseRecord(store.get(RECORD_KEY));
const challenge = parseChallenge(location.search);
const sound = createSound();

// ----- Text corruption / Corrupción de texto -----

// At high glitch levels, Javier's messages get corrupted — harder to know what you're clicking.
// A niveles altos, los mensajes se corrompen: más difícil saber a quién das.
const GLITCH_CHARS_GAME = ["Ж", "Ø", "ñ", "∂", "Δ", "ß", "Ω", "▓", "░", "▄", "╗", "╚", "═", "║", "⚡", "▀"];

function corruptText(text, level) {
  const rate = level >= 5 ? 0.65 : 0.32;
  return [...text].map((c) => (c.trim() && Math.random() < rate ? pick(GLITCH_CHARS_GAME) : c)).join("");
}

// ----- Board / Tablero -----

function buildBoard() {
  for (let i = 0; i < HOLES; i++) {
    const name = `prod-0${i + 1}`;
    const label = `Server ${name} / Servidor ${name}`;
    const face = el("img", { class: "who", "aria-hidden": "true", alt: "" });
    const tag = el("span", { class: "tag", "aria-hidden": "true" });
    const bubble = el("span", { class: "bubble", "aria-hidden": "true" });
    const button = el(
      "button",
      { type: "button", class: "hole", "aria-label": label },
      tag,
      face,
      bubble,
      el("span", { class: "server", "aria-hidden": "true" }, name),
    );
    button.disabled = true;
    button.addEventListener("click", () => hit(i));
    ui.board.append(button);
    holes.push({ button, face, tag, bubble, label, name, who: null, timer: null });
  }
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
  hole.face.src = character.face;
  hole.tag.textContent = character.tag;
  const level = glitchLevel(game);
  const rawLine = pick(character.lines);
  hole.bubble.textContent = level >= 4 ? corruptText(rawLine, level) : rawLine;
  hole.button.classList.add("up", who);
  hole.button.setAttribute("aria-label", `${hole.label} · ${character.label}`);
  if (who === "javier") ui.alert.textContent = `Javier: ${hole.name}`;

  hole.timer = setTimeout(() => {
    if (hole.who === "javier") {
      sound.play("push");
      apply(javierEscaped(game));
      say(`💥 Javier pushed to ${hole.name}! / ¡Javier ha hecho push!`);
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
    hole.bubble.textContent = pick(CAUGHT_LINES);
    hole.button.classList.add("caught");
    clearTimeout(hole.timer);
    hole.timer = setTimeout(() => hide(hole), CAUGHT_VISIBLE_MS);
  } else if (result === "penalty") {
    sound.play("wrong");
    // Said first, so Javier's glitch message (from apply) ends up on top.
    // Se dice antes, para que el mensaje de Javier (de apply) quede encima.
    say("😬 That was a teammate! / ¡Era un compañero!");
    apply(hitTeammate(game));
    flash();
    hide(hole);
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
function renderGlitch() {
  const level = glitchLevel(game);
  if (level === shownGlitch) return;
  if (level === 0) document.documentElement.removeAttribute("data-glitch");
  else document.documentElement.dataset.glitch = String(level);
  if (level > shownGlitch) {
    say(GLITCH_MESSAGES[level - 1]);
    sound.play("glitch");
  }
  if (level < shownGlitch) {
    say(REPAIR_MESSAGES[Math.min(shownGlitch - level - 1, REPAIR_MESSAGES.length - 1)]);
    sound.play("catch"); // reuses the catch sound as positive feedback / reutiliza el sonido de catch como feedback positivo
  }
  shownGlitch = level;
}

function render() {
  renderGlitch();
  ui.score.textContent = game.score;
  ui.time.textContent = game.timeLeft;
  ui.damage.textContent = `${game.damage}%`;
  ui.damageBar.value = game.damage;
  ui.combo.textContent = game.combo > 1 ? `x${game.combo} combo` : "";
  ui.record.textContent = record;
  // Pulsing urgency classes on the damage panel (drives CSS animations).
  // Clases de urgencia en el panel de daño (alimentan las animaciones CSS).
  ui.damageContainer.classList.toggle("damage--critical", game.damage >= 70);
  ui.damageContainer.classList.toggle("damage--max", game.damage >= 90);
}

function apply(next) {
  game = next;
  render();
  if (game.over) end();
}

// ----- Game loop / Bucle de juego -----

function scheduleSpawn() {
  const level = glitchLevel(game);
  // At high glitch levels the page is broken: Javier attacks faster and from more holes.
  // A niveles altos, Javier ataca más rápido y desde más huecos.
  const minDelay = level >= 4 ? 180 : level >= 2 ? 250 : 320;
  const delay = Math.max(minDelay, 900 - (GAME_SECONDS - game.timeLeft) * 18);
  timers.after(delay, () => {
    popUp();
    if (!game.over && Math.random() < 0.25 + level * 0.07) popUp();
    if (!game.over && level >= 3 && Math.random() < 0.35) popUp();
    if (!game.over && level >= 5 && Math.random() < 0.45) popUp();
    if (!game.over) scheduleSpawn();
  });
}

// ----- Fatality: 20 seconds of pure epileptic chaos / Fatality: 20 segundos de caos epiléptico puro -----

// DOM elements corrupted during the fatality; reset on stopFatality.
// Elementos del DOM corrompidos durante el fatality; se restauran en stopFatality.
const CORRUPT_SELECTORS = [".site-nav", ".feed", ".top", ".links", ".combo", ".page-lead"];
let corruptTargets = null;

function corruptDom() {
  if (!corruptTargets) {
    corruptTargets = CORRUPT_SELECTORS.map((s) => document.querySelector(s)).filter(Boolean);
  }
  for (const target of corruptTargets) {
    if (Math.random() < 0.55) {
      const angle = (Math.random() - 0.5) * 80;
      const tx = (Math.random() - 0.5) * 100;
      const ty = (Math.random() - 0.5) * 50;
      const sc = 0.3 + Math.random() * 1.3;
      target.style.transform = `rotate(${angle}deg) translate(${tx}px,${ty}px) scale(${sc})`;
      target.style.opacity = String(0.08 + Math.random() * 0.92);
      target.style.filter = `hue-rotate(${Math.floor(Math.random() * 360)}deg) saturate(${1 + Math.random() * 5})`;
    }
  }
}

function spawnFatalityPopup() {
  const popup = el(
    "div",
    {
      class: "fatality-popup",
      "aria-hidden": "true",
      style: {
        left: `${Math.max(0, Math.floor(Math.random() * (window.innerWidth - 290)))}px`,
        top: `${Math.max(50, Math.floor(Math.random() * (window.innerHeight - 120)))}px`,
      },
    },
    el("div", { class: "fatality-popup-title" }, el("span", {}, "⚠️ javier.exe"), el("span", {}, "✕")),
    el("div", { class: "fatality-popup-body" }, pick(FATALITY_POPUPS)),
  );
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 2000 + Math.random() * 2500);
}

function stopFatality() {
  fatalityTimers.clear();
  document.documentElement.removeAttribute("data-fatality");
  ui.fatalityCountdown.hidden = true;
  document.querySelectorAll(".fatality-popup, .fatality-bug-counter").forEach((n) => n.remove());
  // Restore any elements that were randomly corrupted.
  // Restaurar los elementos que se corrompieron aleatoriamente.
  if (corruptTargets) {
    for (const target of corruptTargets) {
      target.style.transform = "";
      target.style.opacity = "";
      target.style.filter = "";
    }
    corruptTargets = null;
  }
}

/** Runs 20 s of epileptic chaos, then calls onDone. / 20 s de caos epiléptico, luego llama a onDone. */
function startFatality(onDone) {
  if (document.documentElement.hasAttribute("data-fatality")) return; // guard: never start twice
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.setAttribute("data-fatality", "1");
  ui.fatalityCountdown.hidden = false;

  let seconds = Math.round(FATALITY_DURATION_MS / 1000);
  ui.fatalityCountdown.textContent = `💀 JAVIER WAS HERE · ${seconds}s`;

  // Bug counter mounts at the bottom of the page.
  // El contador de bugs se monta al pie de la página.
  let bugCount = 0;
  const bugCounter = el("div", { class: "fatality-bug-counter", "aria-hidden": "true" }, "🐛 BUGS: 0");
  document.body.appendChild(bugCounter);

  if (!calm) {
    fatalityTimers.every(140, spawnFatalityPopup);
    // Bugs increment by thousands per tick — truly infinite.
    // Los bugs suben a miles por tick: verdaderamente infinitos.
    fatalityTimers.every(70, () => {
      bugCount += Math.floor(Math.random() * 2847) + 137;
      bugCounter.textContent = `🐛 BUGS: ${bugCount.toLocaleString("es-ES")}`;
    });
    fatalityTimers.every(160, corruptDom);
  } else {
    // Calm version: counter still climbs, just much slower.
    fatalityTimers.every(400, () => {
      bugCount += 1;
      bugCounter.textContent = `🐛 BUGS: ${bugCount}`;
    });
  }

  fatalityTimers.every(1000, () => {
    seconds -= 1;
    if (seconds <= 0) {
      stopFatality();
      onDone();
      return;
    }
    ui.fatalityCountdown.textContent = `💀 JAVIER WAS HERE · ${seconds}s`;
  });
}

/** Photosensitivity warning first; then the fatality (or straight to the end if skipped). */
function showFatalityWarning(callback) {
  const dialog = ui.fatalityDialog;
  const confirm = document.getElementById("fatality-confirm");
  const skip = document.getElementById("fatality-skip");
  let answered = false;

  function cleanup() {
    confirm.removeEventListener("click", onConfirm);
    skip.removeEventListener("click", onSkip);
    dialog.removeEventListener("close", onClose);
  }

  function answer(watch) {
    answered = true;
    cleanup();
    dialog.close();
    if (watch) startFatality(callback);
    else callback();
  }

  function onConfirm() {
    answer(true);
  }

  function onSkip() {
    answer(false);
  }

  // Escape closes the dialog without a button: treat it as skip, or the game would hang.
  // Escape cierra el diálogo sin botón: lo tratamos como saltar, si no la partida se quedaría colgada.
  function onClose() {
    if (!answered) answer(false);
  }

  confirm.addEventListener("click", onConfirm);
  skip.addEventListener("click", onSkip);
  dialog.addEventListener("close", onClose);
  dialog.showModal();
  skip.focus();
}

function start() {
  timers.clear();
  stopFatality();
  ui.share.hidden = true;
  ui.shareHint.textContent = "";
  // Remove the certificate button added by the last game. / Quita el botón de certificado de la partida anterior.
  ui.overlay.querySelector(".cert-btn")?.remove();
  game = createGame();
  shownGlitch = 0;
  document.documentElement.classList.remove("down");
  document.documentElement.removeAttribute("data-glitch");
  ui.damageContainer.classList.remove("damage--critical", "damage--max");
  ui.feed.replaceChildren();
  ui.overlay.hidden = true;
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = false;
  }
  render();
  say("🚨 Javier is online. Stop his pushes! / Javier está conectado. ¡Para sus push!");
  holes[4].button.focus();
  sound.play("start");
  timers.every(1000, () => {
    apply(tick(game));
    if (!game.over && game.timeLeft <= 5) sound.play("tick");
  });
  scheduleSpawn();
}

function end() {
  timers.clear();
  for (const hole of holes) {
    hide(hole);
    hole.button.disabled = true;
  }

  if (game.damage >= MAX_DAMAGE) {
    // Production is down: warning, then the fatality, then the results.
    // Producción caída: aviso, luego el fatality y después los resultados.
    showFatalityWarning(() => {
      document.documentElement.classList.add("down");
      showGameOver();
    });
  } else {
    showGameOver();
  }
}

function showGameOver() {
  // Clear glitch so the results overlay is always readable. / Limpia el glitch para que el overlay sea legible.
  document.documentElement.removeAttribute("data-glitch");
  shownGlitch = 0;

  const isRecord = game.score > record;
  if (isRecord) {
    record = game.score;
    store.set(RECORD_KEY, String(record));
  }

  // The certificate unlocks at 500 points. / El certificado se desbloquea con 500 puntos.
  const certUnlocked = game.score >= CERT_MIN_SCORE;
  if (certUnlocked) store.set(CERT_KEY, String(game.score));

  const finalRank = rank(game);
  sound.play(finalRank === "down" ? "down" : finalRank === "legend" || isRecord ? "win" : "end");

  const { title, text } = RANKS[finalRank];
  const verdict = CHALLENGE_VERDICTS[challengeResult(game, challenge)];
  const stats = `${game.score} points / puntos · ${game.caught} caught / pillados · ${game.escaped} pushes · best combo / mejor combo x${game.bestCombo}`;
  ui.result.replaceChildren(
    el("h2", {}, title),
    el("p", {}, text),
    el("p", {}, stats),
    isRecord && el("p", {}, "⭐ New record! / ¡Nuevo récord!"),
    certUnlocked &&
      el(
        "p",
        { class: "cert-unlock" },
        "🏅 500+ score unlocked your certificate! / ¡Certificado desbloqueado con 500+!",
      ),
    verdict && el("p", { class: "verdict" }, verdict),
  );
  ui.share.hidden = false;
  ui.shareHint.textContent = "";
  ui.start.textContent = "🔁 Play again / Jugar otra vez";
  if (certUnlocked) {
    ui.overlay
      .querySelector(".overlay-actions")
      .append(el("a", { class: "btn cert-btn", href: "../certificate/" }, "🏅 Get your certificate / Tu certificado"));
  }
  ui.overlay.hidden = false;
  ui.start.focus();
  document.documentElement.classList.toggle("down", game.damage >= MAX_DAMAGE);
  render();
}

ui.start.addEventListener("click", start);

// ----- Share and challenge / Compartir y reto -----

async function share() {
  const text = shareText(game);
  try {
    if (navigator.share) {
      await navigator.share({ title: "Catch Javier / Atrapa a Javier", text });
      return;
    }
    await navigator.clipboard.writeText(text);
    ui.shareHint.textContent = "📋 Copied! Paste it to a friend. / ¡Copiado! Pégaselo a un amigo.";
  } catch (error) {
    if (error?.name !== "AbortError") ui.shareHint.textContent = text;
  }
}

ui.share.addEventListener("click", share);

if (challenge !== null) {
  ui.challenge.textContent = `🎯 A friend scored ${challenge} points. Beat them! / Un amigo hizo ${challenge} puntos. ¡Supéralo!`;
  ui.challenge.hidden = false;
}

bindSoundToggle($("#sound"), sound);

document.addEventListener("keydown", (event) => {
  // Don't steal browser shortcuts (Ctrl+1 switches tab) or repeat on a held key.
  // No robar atajos del navegador (Ctrl+1 cambia de pestaña) ni repetir con la tecla pulsada.
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey || !ui.overlay.hidden) return;
  // Keys do nothing while the warning dialog is open. / Las teclas no hacen nada con el aviso abierto.
  if (ui.fatalityDialog.open) return;
  const index = holeForKey(event.key);
  if (index !== null) hit(index);
});

buildBoard();
render();
