// Javierómetro widget. Paste this in any website:
// Widget del Javierómetro. Pégalo en cualquier web:
//
//   <script type="module" src="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/widget.js"></script>
//
// Options on the same <script> tag / Opciones en la misma etiqueta <script>:
//   data-position="bottom-right" | "bottom-left"   (default: bottom-right)
//   data-lang="en" | "es"                          (default: the page language)
//
// It only READS the page, in the visitor's browser. Nothing is sent anywhere.
// Solo LEE la página, en el navegador del visitante. No se envía nada a ningún sitio.
// It lives in a Shadow DOM, so it never touches the host page's styles.
// Vive en un Shadow DOM: nunca toca los estilos de la web donde se pega.

import { analyse } from "./rules.js";
import { scanPage } from "./scan.js";

const HOME = "https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/";
const ROOT_TAG = "javier-meter";

// Errors seen while the page is open (only counted, never sent). / Errores vistos (solo se cuentan, nunca se envían).
let consoleErrors = 0;
addEventListener("error", () => consoleErrors++);
addEventListener("unhandledrejection", () => consoleErrors++);

const script = document.currentScript ?? document.querySelector('script[src*="meter/widget.js"]');
const options = {
  position: script?.dataset.position === "bottom-left" ? "bottom-left" : "bottom-right",
  lang: (script?.dataset.lang ?? document.documentElement.lang ?? "en").startsWith("es") ? "es" : "en",
};
const fixedLang = Boolean(script?.dataset.lang);

const TEXT = {
  en: {
    label: "javierized",
    title: "Javierómetro",
    none: "Nothing to report. Javier never touched this page.",
    rescan: "Scan again",
    more: "What is this?",
    close: "Close",
    javier: "Javier says",
  },
  es: {
    label: "javierizado",
    title: "Javierómetro",
    none: "Nada que reportar. Javier nunca tocó esta página.",
    rescan: "Volver a analizar",
    more: "¿Qué es esto?",
    close: "Cerrar",
    javier: "Javier dice",
  },
};

// Styles come from a file next to this script (allowed by CSPs like style-src 'self'), never inline.
// Los estilos vienen de un archivo junto a este script (lo permiten CSP como style-src 'self'), nunca en línea.
const STYLES_URL = new URL("./widget.css", import.meta.url).href;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "class") node.className = value;
    else node.setAttribute(key, value);
  }
  node.append(...children.filter((child) => child != null && child !== false));
  return node;
}

function mount() {
  if (document.querySelector(ROOT_TAG)) return; // only once / solo una vez
  const host = document.createElement(ROOT_TAG);
  const shadow = host.attachShadow({ mode: "open" });
  const ignore = (node) => node === host || (node instanceof Node && host.contains(node));
  const dot = el("span", { class: "dot", "aria-hidden": "true" });
  const chipText = el("span", {}, `💀 …% ${TEXT[options.lang].label}`);
  const chip = el(
    "button",
    { class: "chip", type: "button", "aria-expanded": "false", "aria-controls": "jm-panel" },
    dot,
    chipText,
  );
  const panel = el("section", { class: "panel", id: "jm-panel", "aria-label": TEXT[options.lang].title, hidden: "" });
  shadow.append(
    el("link", { rel: "stylesheet", href: STYLES_URL }),
    el("div", { class: `wrap ${options.position}` }, panel, chip),
  );

  function render() {
    const t = TEXT[options.lang];
    const { score, grade, issues } = analyse(scanPage(document, { ignore, consoleErrors }));
    dot.style.background = grade.colour;
    chipText.textContent = `💀 ${score}% ${t.label}`;
    chip.setAttribute("aria-label", `${t.title}: ${score}% ${t.label}, ${grade.letter}`);

    const list = issues.length
      ? el(
          "ul",
          {},
          ...issues.map((issue) =>
            el(
              "li",
              {},
              el("b", {}, `${issue[options.lang]} · ${issue.count}`),
              el("small", {}, `${t.javier}: “${issue.javier.split(" / ")[options.lang === "es" ? 1 : 0]}”`),
            ),
          ),
        )
      : el("p", { class: "verdict" }, t.none);

    const gradeBadge = el("span", { class: "grade" }, grade.letter);
    gradeBadge.style.background = grade.colour;
    const rescan = el("button", { class: "act", type: "button" }, `🔁 ${t.rescan}`);
    rescan.addEventListener("click", render);
    const close = el("button", { class: "act", type: "button" }, t.close);
    close.addEventListener("click", () => toggle(false));

    panel.replaceChildren(
      el("h2", {}, `💀 ${t.title}`),
      el("div", { class: "score" }, el("b", {}, `${score}%`), gradeBadge),
      el("p", { class: "verdict" }, grade[options.lang]),
      list,
      el(
        "div",
        { class: "actions" },
        rescan,
        close,
        el("a", { class: "act", href: HOME, target: "_blank", rel: "noopener" }, t.more),
      ),
    );
    panel.setAttribute("aria-label", t.title);
  }

  function toggle(open = panel.hidden) {
    panel.hidden = !open;
    chip.setAttribute("aria-expanded", String(open));
    if (open) render();
    else chip.focus();
  }

  chip.addEventListener("click", () => toggle());
  shadow.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) toggle(false);
  });

  document.body.append(host);
  render();
  if (!fixedLang) {
    document.addEventListener("langchange", (event) => {
      options.lang = event.detail === "es" ? "es" : "en";
      render();
    });
  }
}

// Scan once the page has finished loading, so its CSS and images are counted.
// Analiza cuando la página ha terminado de cargar, para contar su CSS e imágenes.
if (document.readyState === "complete") mount();
else addEventListener("load", mount, { once: true });
