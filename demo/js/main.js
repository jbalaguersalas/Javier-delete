import { isMelting, startMeltdown, stopMeltdown } from "./meltdown.js";
import { initPhone } from "./phone.js";
import { bindSoundToggle, createSound } from "../../shared/sound.js";
import { $, formatNumber, safeStorage, trapFocus } from "../../shared/utils.js";

const root = document.documentElement;
const session = safeStorage(() => sessionStorage);
const sound = createSound();

const MAX_BUGS = 999_999;
const BUGS_BY_LEVEL = { 1: 37, 2: 412 };
const REVERT_FAIL_RATE = 0.3;
const WARNED_KEY = "jv-warned";

const ui = {
  bugs: $("#bugs"),
  log: $("#log"),
  modal: $("#jv-modal"),
  modalBox: $("#jv-modal .jv-modal-box"),
  lastPushButton: $('[data-level="3"]'),
};

let bugs = 0;
let countTimer = null;
let javierCss = null;
// After The Last Push: the 1st revert always fails and the 2nd always works (as the README says).
// Tras El último push: el 1.er revert siempre falla y el 2.º siempre funciona (como dice el README).
let lastPushReverts = null;

// ----- Panel output / Salida del panel -----

function log(text, ok = false) {
  ui.log.textContent = text;
  ui.log.classList.toggle("ok", ok);
}

const showBugs = (n) => (ui.bugs.textContent = n >= MAX_BUGS ? "∞" : formatNumber(n));

function countBugsTo(target) {
  clearInterval(countTimer);
  const from = bugs;
  bugs = Math.min(MAX_BUGS, target);
  let step = 0;
  countTimer = setInterval(() => {
    step += 1;
    showBugs(Math.round(from + ((bugs - from) * step) / 20));
    if (step === 20) clearInterval(countTimer);
  }, 30);
}

function addBugs(n) {
  clearInterval(countTimer);
  bugs = Math.min(MAX_BUGS, bugs + n);
  showBugs(bugs);
}

// ----- Actions / Acciones -----

function loadJavierCss() {
  javierCss ??= document.head.appendChild(
    Object.assign(document.createElement("link"), { rel: "stylesheet", href: "../javier.css" }),
  );
}

function push(level) {
  stopMeltdown();
  lastPushReverts = null;
  loadJavierCss();
  root.classList.add("pushed");
  root.classList.toggle("force", level >= 2);
  countBugsTo(Math.max(bugs, BUGS_BY_LEVEL[level]));
  sound.play(level >= 2 ? "force" : "push");
  log("Everything up-to-date. (lie / mentira)");
}

function lastPush() {
  if (isMelting()) return;
  loadJavierCss();
  root.classList.add("pushed", "force");
  lastPushReverts = 0;
  startMeltdown({ log, addBugs, play: (name) => sound.play(name) });
}

function revertFails() {
  if (lastPushReverts !== null) return lastPushReverts++ === 0;
  return Math.random() < REVERT_FAIL_RATE;
}

function revert() {
  if (!javierCss) return log("Nothing to revert. Yet. / Nada que revertir. Aún.", true);

  if (revertFails()) {
    sound.play("wrong");
    if (!isMelting()) countBugsTo(bugs + 3);
    return log("error: Javier pushed on top. Try again. / Javier ha hecho push encima.");
  }

  stopMeltdown();
  lastPushReverts = null;
  javierCss.remove();
  javierCss = null;
  root.classList.remove("pushed", "force");
  countBugsTo(0);
  sound.play("ok");
  log("Reverted. For now. / Revertido. Por ahora.", true);
}

// ----- Photosensitivity warning / Aviso de fotosensibilidad -----

function askLastPush() {
  if (session.get(WARNED_KEY)) return lastPush();
  ui.modal.hidden = false;
  $("#jv-no").focus();
}

function closeModal() {
  ui.modal.hidden = true;
  ui.lastPushButton.focus();
}

// ----- Wiring / Conexión de eventos -----

const phone = initPhone(() => root.classList.contains("force"));

document.querySelectorAll("[data-level]").forEach((button) =>
  button.addEventListener("click", () => {
    const level = Number(button.dataset.level);
    if (level === 3) askLastPush();
    else push(level);
    phone.refresh();
  }),
);

$("#revert").addEventListener("click", () => {
  revert();
  phone.refresh();
});

$("#jv-go").addEventListener("click", () => {
  session.set(WARNED_KEY, "1");
  closeModal();
  lastPush();
  phone.refresh();
});

$("#jv-no").addEventListener("click", () => {
  closeModal();
  log("Wise choice. Javier disagrees. / Sabia decisión. Javier no opina igual.", true);
});

bindSoundToggle($("#jv-sound"), sound);

document.addEventListener("keydown", (event) => {
  if (ui.modal.hidden) return;
  if (event.key === "Escape") closeModal();
  else trapFocus(ui.modalBox, event);
});
