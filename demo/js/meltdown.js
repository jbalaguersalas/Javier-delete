// Level 3: The Last Push. Everything it adds is marked with .jv-fx so it can be removed.
// Nivel 3: El último push. Todo lo que añade lleva .jv-fx para poder quitarlo.
import { CONSOLE_LINES, GLITCH_CHARS, POPUP_COLORS, POPUPS, RAIN, STORY } from "./content.js";
import { createScheduler, el, pick, rand } from "../../shared/utils.js";

const root = document.documentElement;
const timers = createScheduler();
// Effects hidden by the blue screen: stopped when it appears. / Efectos que tapa la pantalla azul: se paran al salir.
const hiddenByBlueScreen = createScheduler();
const originalText = new Map();
const originalTitle = document.title;

const BLUE_SCREEN_AT = 7000;
const MAX_POPUPS = 28;
const MAX_CONSOLE_LINES = 12;
const MAX_RAIN = 60;

export const isMelting = () => root.classList.contains("meltdown");

function addLayer(className) {
  return document.body.appendChild(el("div", { class: `${className} jv-fx`, "aria-hidden": "true" }));
}

function keepLast(container, max) {
  while (container.children.length > max) container.firstElementChild.remove();
}

function pageTextNodes() {
  const nodes = [];
  for (const area of document.querySelectorAll("header, main, .site-footer")) {
    const walker = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.trim()) nodes.push(walker.currentNode);
    }
  }
  return nodes;
}

function rotText(node) {
  if (!originalText.has(node)) originalText.set(node, node.nodeValue);
  if (Math.random() < 0.15) {
    node.nodeValue = node.nodeValue.replace(/[A-Za-zÀ-ÿ]{3,}/, "JAVIER");
    return;
  }
  const chars = [...node.nodeValue];
  const i = rand(0, chars.length - 1);
  if (chars[i].trim()) chars[i] = pick(GLITCH_CHARS);
  node.nodeValue = chars.join("");
}

function spawnPopup(container) {
  container.append(
    el(
      "div",
      {
        class: "jv-popup",
        "--c": pick(POPUP_COLORS),
        style: {
          left: `${rand(0, Math.max(0, innerWidth - 260))}px`,
          top: `${rand(0, Math.max(0, innerHeight - 130))}px`,
        },
      },
      el("div", { class: "jv-popup-bar" }, el("span", {}, "⚠️ javier.exe"), el("span", {}, "✕")),
      el("div", { class: "jv-popup-body" }, pick(POPUPS)),
      el("div", { class: "jv-popup-ok" }, "OK"),
    ),
  );
  keepLast(container, MAX_POPUPS);
}

function writeConsole(container) {
  const text = pick(CONSOLE_LINES);
  const time = new Date().toISOString().slice(11, 23);
  container.append(el("div", { class: text.startsWith("WARN") ? "warn" : "" }, `[${time}] ${text}`));
  keepLast(container, MAX_CONSOLE_LINES);
}

function dropEmoji(container) {
  const drop = el(
    "span",
    { style: { left: `${rand(0, 98)}vw`, fontSize: `${rand(18, 52)}px`, animationDuration: `${rand(15, 35) / 10}s` } },
    pick(RAIN),
  );
  drop.addEventListener("animationend", () => drop.remove());
  container.append(drop);
  // Paused animations (background tab) never end: cap the drops. / En segundo plano las animaciones no acaban: límite.
  keepLast(container, MAX_RAIN);
}

function moveGlitchBars(bars) {
  for (const bar of bars) {
    Object.assign(bar.style, {
      top: `${rand(0, 95)}vh`,
      height: `${rand(6, 40)}px`,
      translate: `${rand(-30, 30)}px 0`,
    });
  }
}

function showBlueScreen() {
  const percent = el("span", {}, "0");
  addLayer("jv-jsod").append(
    el("div", { class: "jv-sad" }, ":("),
    el(
      "div",
      { class: "jv-jsod-title" },
      "Your website ran into a problem caused by Javier and needs to restart.",
      el("br"),
      "Tu web ha tenido un problema por culpa de Javier y tiene que reiniciarse.",
    ),
    el("div", { class: "jv-jsod-progress" }, percent, "% complete / completado"),
    el(
      "div",
      { class: "jv-jsod-small" },
      "Stop code / Código de parada: JAVIER_PUSHED_ON_FRIDAY",
      el("br"),
      'If you call support, say / Si llamas a soporte, di: "it works on my machine"',
      el("br"),
      "Try / Prueba: ",
      el("b", {}, "git revert"),
      " →",
    ),
  );
  // Stuck at 47 %, like the commits / Atascado en el 47 %, como los commits
  timers.every(110, () => {
    if (Number(percent.textContent) < 47) percent.textContent = Number(percent.textContent) + 1;
  });
}

/**
 * @param {{ log: (text: string) => void, addBugs: (n: number) => void, play?: (name: string) => void }} hooks
 */
export function startMeltdown({ log, addBugs, play = () => {} }) {
  if (isMelting()) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("meltdown");
  log("☢️ git push --force origin main");

  addLayer("jv-blend");
  addLayer("jv-scan");
  const popups = addLayer("jv-popups");
  const consoleBox = addLayer("jv-console");
  const textNodes = pageTextNodes();

  play("alarm");
  hiddenByBlueScreen.every(calm ? 900 : 280, () => spawnPopup(popups));
  // One error sound every few popups, not on every one. / Un sonido cada pocas ventanas, no en todas.
  hiddenByBlueScreen.every(calm ? 1800 : 900, () => play("popup"));
  hiddenByBlueScreen.every(160, () => writeConsole(consoleBox));
  hiddenByBlueScreen.every(calm ? 400 : 90, () => rotText(pick(textNodes)));
  timers.every(100, () => addBugs(rand(137, 2847 * 3)));

  let flip = false;
  timers.every(700, () => {
    flip = !flip;
    document.title = flip ? "💀 JAVIER WAS HERE 💀" : "🔥 500 · git push --force 🔥";
  });

  if (!calm) {
    const rain = addLayer("jv-rain");
    const bars = [addLayer("jv-glitch"), addLayer("jv-glitch"), addLayer("jv-glitch")];
    timers.every(120, () => dropEmoji(rain));
    hiddenByBlueScreen.every(320, () => moveGlitchBars(bars));
    hiddenByBlueScreen.every(1300, () => play("glitch"));
  }

  for (const { at, text } of STORY) timers.after(at, () => log(text));
  timers.after(BLUE_SCREEN_AT, () => {
    play("bluescreen");
    hiddenByBlueScreen.clear();
    popups.remove();
    consoleBox.remove();
    showBlueScreen();
    log("500 Internal Server Error 💀");
  });
}

export function stopMeltdown() {
  if (!isMelting()) return;
  timers.clear();
  hiddenByBlueScreen.clear();
  document.querySelectorAll(".jv-fx").forEach((node) => node.remove());
  originalText.forEach((text, node) => (node.nodeValue = text));
  originalText.clear();
  document.title = originalTitle;
  root.classList.remove("meltdown");
}
