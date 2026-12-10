import { isMelting, startMeltdown, stopMeltdown } from "./meltdown.js";
import { initPhone } from "./phone.js";
import { $, formatNumber } from "./utils.js";

const root = document.documentElement;
const MAX_BUGS = 999_999;
const BUGS_BY_LEVEL = { 1: 37, 2: 412 };
const REVERT_FAIL_RATE = 0.3;
const WARNED_KEY = "jv-warned";

const ui = { bugs: $("#bugs"), log: $("#log"), modal: $("#jv-modal") };

let bugs = 0;
let countTimer = null;
let javierCss = null;
let failNextRevert = false;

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
  loadJavierCss();
  root.classList.add("pushed");
  root.classList.toggle("force", level >= 2);
  countBugsTo(Math.max(bugs, BUGS_BY_LEVEL[level]));
  log("Everything up-to-date. (lie / mentira)");
}

function lastPush() {
  if (isMelting()) return;
  loadJavierCss();
  root.classList.add("pushed", "force");
  failNextRevert = true; // The first revert always fails / El primer revert siempre falla
  startMeltdown({ log, addBugs });
}

function revert() {
  if (!javierCss) return log("Nothing to revert. Yet. / Nada que revertir. Aún.", true);

  if (failNextRevert || Math.random() < REVERT_FAIL_RATE) {
    failNextRevert = false;
    if (!isMelting()) countBugsTo(bugs + 3);
    return log("error: Javier pushed on top. Try again. / Javier ha hecho push encima.");
  }

  stopMeltdown();
  javierCss.remove();
  javierCss = null;
  root.classList.remove("pushed", "force");
  countBugsTo(0);
  log("Reverted. For now. / Revertido. Por ahora.", true);
}

// ----- Photosensitivity warning / Aviso de fotosensibilidad -----

function askLastPush() {
  if (sessionStorage.getItem(WARNED_KEY)) return lastPush();
  ui.modal.hidden = false;
  $("#jv-no").focus();
}

function closeModal() {
  ui.modal.hidden = true;
}

// ----- Wiring / Conexión de eventos -----

const phone = initPhone(() => root.classList.contains("force"));

document.querySelectorAll("[data-level]").forEach((button) =>
  button.addEventListener("click", () => {
    const level = Number(button.dataset.level);
    if (level === 3) askLastPush();
    else push(level);
    setTimeout(phone.refresh, 300);
  }),
);

$("#revert").addEventListener("click", revert);

$("#jv-go").addEventListener("click", () => {
  sessionStorage.setItem(WARNED_KEY, "1");
  closeModal();
  lastPush();
  setTimeout(phone.refresh, 300);
});

$("#jv-no").addEventListener("click", () => {
  closeModal();
  log("Wise choice. Javier disagrees. / Sabia decisión. Javier no opina igual.", true);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !ui.modal.hidden) closeModal();
});
