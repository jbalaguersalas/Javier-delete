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
const CAUGHT_VISIBLE_MS = 250;
const FEED_LINES = 4;

// Each character has a different face, tag and border, so colour is never the only cue.
// Cada personaje tiene cara, etiqueta y borde distintos: el color nunca es la única pista.
const CHARACTERS = {
  javier: {
    face: "😈",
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

const CHALLENGE_VERDICTS = {
  beaten: "🏆 Challenge beaten! / ¡Reto superado!",
  tie: "🤝 Exact tie. Rematch? / Empate exacto. ¿Revancha?",
  lost: "😤 Not this time. Try again? / Esta vez no. ¿Otra?",
};

const store = safeStorage(() => localStorage);
const timers = createScheduler();
const holes = [];
let game = createGame();
let record = parseRecord(store.get(RECORD_KEY));
const challenge = parseChallenge(location.search);
const sound = createSound();

// ----- Board / Tablero -----

function buildBoard() {
  for (let i = 0; i < HOLES; i++) {
    const name = `prod-0${i + 1}`;
    const label = `Server ${name} / Servidor ${name}`;
    const face = el("span", { class: "who", "aria-hidden": "true" });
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
  hole.face.textContent = character.face;
  hole.tag.textContent = character.tag;
  hole.bubble.textContent = pick(character.lines);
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
  shownGlitch = level;
}

function render() {
  renderGlitch();
  ui.score.textContent = game.score;
  ui.time.textContent = game.timeLeft;
  ui.damage.textContent = `${game.damage}%`;
  ui.damageBar.style.width = `${game.damage}%`;
  ui.damageBar.classList.toggle("critical", game.damage >= 60);
  ui.combo.textContent = game.combo > 1 ? `x${game.combo} combo` : "";
  ui.record.textContent = record;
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
  ui.share.hidden = true;
  ui.shareHint.textContent = "";
  game = createGame();
  document.documentElement.classList.remove("down");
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

  const isRecord = game.score > record;
  if (isRecord) {
    record = game.score;
    store.set(RECORD_KEY, String(record));
  }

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
    verdict && el("p", { class: "verdict" }, verdict),
  );
  ui.share.hidden = false;
  ui.shareHint.textContent = "";
  ui.start.textContent = "🔁 Play again / Jugar otra vez";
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
  const index = holeForKey(event.key);
  if (index !== null) hit(index);
});

buildBoard();
render();
