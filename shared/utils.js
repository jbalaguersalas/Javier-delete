// Small helpers shared by the demo, the game and the certificate.
// Pequeñas utilidades compartidas por la demo, el juego y el certificado.

export const $ = (selector) => document.querySelector(selector);

export const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const pick = (list) => list[rand(0, list.length - 1)];

export const formatNumber = (n) => n.toLocaleString("es-ES");

/**
 * Creates a DOM element without innerHTML, so text can never run as code.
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
  const stops = [];
  return {
    every(ms, fn) {
      const id = setInterval(fn, ms);
      stops.push(() => clearInterval(id));
    },
    after(ms, fn) {
      const id = setTimeout(fn, ms);
      stops.push(() => clearTimeout(id));
    },
    clear() {
      stops.splice(0).forEach((stop) => stop());
    },
  };
}

/**
 * localStorage / sessionStorage that never throws: some browsers block storage
 * (private mode, strict privacy settings) and then any access raises an error.
 * localStorage / sessionStorage que nunca lanza errores: algunos navegadores bloquean
 * el almacenamiento (modo privado, privacidad estricta) y cualquier acceso falla.
 *
 * @param {() => Storage} getArea e.g. () => localStorage
 */
export function safeStorage(getArea) {
  return {
    get(key) {
      try {
        return getArea().getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        getArea().setItem(key, value);
      } catch {
        // Storage blocked or full: the feature keeps working without memory.
        // Almacenamiento bloqueado o lleno: la función sigue sin memoria.
      }
    },
  };
}

/**
 * Keeps Tab / Shift+Tab inside a container (for dialogs).
 * Mantiene Tab / Shift+Tab dentro de un contenedor (para diálogos).
 */
export function trapFocus(container, event) {
  if (event.key !== "Tab") return;
  const focusable = [...container.querySelectorAll("button:not([disabled]), a[href], input, select")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
