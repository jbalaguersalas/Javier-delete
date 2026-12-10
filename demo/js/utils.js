export const $ = (selector) => document.querySelector(selector);

export const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const pick = (list) => list[rand(0, list.length - 1)];

export const formatNumber = (n) => n.toLocaleString("es-ES");

/**
 * Creates a DOM element without innerHTML, so text can never be run as code.
 * Crea un elemento del DOM sin innerHTML, así el texto nunca se ejecuta como código.
 *
 * el("p", { class: "note", style: { left: "10px" }, "--c": "red" }, "Hello", child)
 */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "class") node.className = value;
    else if (key === "style") Object.assign(node.style, value);
    else if (key.startsWith("--")) node.style.setProperty(key, value);
    else node.setAttribute(key, value);
  }
  node.append(...children.flat().filter((child) => child != null && child !== false));
  return node;
}

/**
 * Groups timers so they can all be stopped at once.
 * Agrupa temporizadores para poder pararlos todos a la vez.
 */
export function createScheduler() {
  const ids = [];
  return {
    every: (ms, fn) => ids.push(setInterval(fn, ms)),
    after: (ms, fn) => ids.push(setTimeout(fn, ms)),
    clear() {
      ids.forEach((id) => clearTimeout(id));
      ids.length = 0;
    },
  };
}
