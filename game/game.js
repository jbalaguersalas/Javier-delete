// "Catch Javier": the DOM, timers and sound-free effects. The rules live in game-logic.js.
// "Atrapa a Javier": DOM, temporizadores y efectos. Las reglas están en game-logic.js.
import {
  GAME_SECONDS,
  HOLES,
  MAX_DAMAGE,
  catchJavier,
  createGame,
  hitTeammate,
  javierEscaped,
  nextCharacter,
  parseRecord,
  rank,
  showTime,
  tick,
} from "./game-logic.js";

const RECORD_KEY = "jv-catch-record";

const JAVIER_LINES = [
  "git push --force",
  "small fix 😎",
  "!important",
  "Friday deploy 🚀",
  "rm -rf tests/",
  "works on my machine",
];
const TEAMMATE_LINES = ["Writing tests ✅", "Code review 👀", "Fixing Javier's bug", "Reading the docs 📚"];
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

const $ = (selector) => document.querySelector(selector);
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
};

let game = createGame();
let record = parseRecord(localStorage.getItem(RECORD_KEY));
let clock = null;
let spawner = null;
const holes = [];

// ----- Board / Tablero -----

function buildBoard() {
  for (let i = 0; i < HOLES; i++) {
    const label = `Server ${i + 1} / Servidor ${i + 1}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hole";
    button.disabled = true;
    button.setAttribute("aria-label", label);

    const face = document.createElement("span");
    face.className = "who";
    const bubble = document.createElement("span");
    bubble.className = "bubble";
    const server = document.createElement("span");
    server.className = "server";
    server.textContent = `prod-0${i + 1}`;

    button.append(face, bubble, server);
    button.addEventListener("click", () => hit(i));
    ui.board.append(button);
    holes.push({ button, face, bubble, label, name: server.textContent, who: null, timer: null });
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
  const hole = free[Math.floor(Math.random() * free.length)];
  const who = nextCharacter();
  const lines = who === "javier" ? JAVIER_LINES : TEAMMATE_LINES;

  hole.who = who;
  hole.face.textContent = who === "javier" ? "🧑‍💻" : "👩‍💻";
  hole.bubble.textContent = lines[Math.floor(Math.random() * lines.length)];
  hole.button.classList.add("up", who);
  hole.button.setAttribute("aria-label", `${hole.label} · ${who === "javier" ? "Javier!" : "teammate / compañero"}`);

  hole.timer = setTimeout(() => {
    if (hole.who === "javier") {
      apply(javierEscaped(game));
      say(`💥 Javier pushed to ${hole.name}! / ¡Javier ha hecho push!`);
      flash("bad");
    }
    hide(hole);
  }, showTime(game.timeLeft));
}

function hit(index) {
  const hole = holes[index];
  if (!hole.who || game.over) return;

  if (hole.who === "javier") {
    apply(catchJavier(game));
    hole.bubble.textContent = CAUGHT_LINES[Math.floor(Math.random() * CAUGHT_LINES.length)];
    hole.button.classList.add("caught");
    hole.who = "caught";
    clearTimeout(hole.timer);
    hole.timer = setTimeout(() => hide(hole), 250);
  } else {
    apply(hitTeammate(game));
    say("😬 That was a teammate! / ¡Era un compañero!");
    flash("bad");
    hide(hole);
  }
}

// ----- Screen / Pantalla -----

function say(text) {
  const line = document.createElement("li");
  line.textContent = text;
  ui.feed.prepend(line);
  while (ui.feed.children.length > 4) ui.feed.lastElementChild.remove();
}

function flash(kind) {
  ui.board.classList.remove("flash-bad");
  void ui.board.offsetWidth; // restart the animation / reinicia la animación
  ui.board.classList.add(`flash-${kind}`);
}

function render() {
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
  spawner = setTimeout(() => {
    popUp();
    if (!game.over && Math.random() < 0.25) popUp();
    if (!game.over) scheduleSpawn();
  }, delay);
}

function start() {
  game = createGame();
  ui.feed.replaceChildren();
  ui.overlay.hidden = true;
  holes.forEach((hole) => {
    hide(hole);
    hole.button.disabled = false;
  });
  render();
  say("🚨 Javier is online. Stop his pushes! / Javier está conectado. ¡Para sus push!");
  holes[4].button.focus();
  clock = setInterval(() => apply(tick(game)), 1000);
  scheduleSpawn();
}

function end() {
  clearInterval(clock);
  clearTimeout(spawner);
  holes.forEach((hole) => {
    hide(hole);
    hole.button.disabled = true;
  });

  const isRecord = game.score > record;
  if (isRecord) {
    record = game.score;
    localStorage.setItem(RECORD_KEY, String(record));
  }

  const { title, text } = RANKS[rank(game)];
  const lines = [
    ["h2", title],
    ["p", text],
    [
      "p",
      `${game.score} points / puntos · ${game.caught} caught / pillados · ${game.escaped} pushes · best combo / mejor combo x${game.bestCombo}`,
    ],
  ];
  if (isRecord) lines.push(["p", "⭐ New record! / ¡Nuevo récord!"]);
  ui.result.replaceChildren(
    ...lines.map(([tag, value]) => Object.assign(document.createElement(tag), { textContent: value })),
  );
  ui.start.textContent = "🔁 Play again / Jugar otra vez";
  ui.overlay.hidden = false;
  ui.start.focus();
  document.body.classList.toggle("down", game.damage >= MAX_DAMAGE);
  render();
}

ui.start.addEventListener("click", () => {
  document.body.classList.remove("down");
  start();
});

// Keys 1-9 hit the holes like a numeric keypad / Las teclas 1-9 golpean como un teclado numérico
document.addEventListener("keydown", (event) => {
  const n = Number(event.key);
  if (Number.isInteger(n) && n >= 1 && n <= HOLES) hit(n - 1);
});

buildBoard();
render();
