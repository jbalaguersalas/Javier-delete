// The Fatality-push script: pure data, so it can be tested. Times in ms from the start.
// El guion del Fatality-push: datos puros, así se puede testear. Tiempos en ms desde el inicio.
//
// Effects / Efectos:
//   terminal  · the fake terminal opens / se abre la terminal falsa
//   infect    · the website starts to break / la web empieza a romperse
//   trapped   · the Cancel button appears and multiplies / aparece el botón Cancelar y se multiplica
//   collapse  · the website falls apart / la web se cae a trozos
//   countdown · slow shake / temblor lento
//   fatality  · black screen, FATALITY / pantalla negra, FATALITY
//   reveal    · "just kidding" and restore / "era broma" y restaurar

// Animated emoji for each effect (assets/emoji/, Noto Animated Emoji, CC BY 4.0).
// Emoji animado de cada efecto (assets/emoji/, Noto Animated Emoji, CC BY 4.0).
export const EFFECT_EMOJI = {
  terminal: { name: "fire", text: "🔥" },
  infect: { name: "siren", text: "🚨" },
  trapped: { name: "grimace", text: "😬" },
  collapse: { name: "boom", text: "💥" },
  countdown: { name: "siren", text: "🚨" },
  fatality: { name: "skull", text: "💀" },
  reveal: { name: "cool", text: "😎" },
};

export const FATALITY_EFFECTS = ["terminal", "infect", "trapped", "collapse", "countdown", "fatality", "reveal"];

export const FATALITY_SCRIPT = [
  { at: 0, effect: "terminal", en: "javier@prod:~$ git push --fatality", es: "javier@prod:~$ git push --fatality" },
  {
    at: 1200,
    effect: "terminal",
    en: "Bypassing branch protection… 100%",
    es: "Saltándose la protección de la rama… 100 %",
  },
  {
    at: 2400,
    effect: "terminal",
    en: "Disabling CI… done · Deleting tests… 2,847 deleted",
    es: "Desactivando la CI… hecho · Borrando tests… 2.847 borrados",
  },
  {
    at: 3800,
    effect: "infect",
    en: "Injecting !important into 4,382 rules…",
    es: "Inyectando !important en 4.382 reglas…",
  },
  {
    at: 5300,
    effect: "infect",
    en: "Converting the database to Comic Sans…",
    es: "Pasando la base de datos a Comic Sans…",
  },
  {
    at: 6800,
    effect: "infect",
    en: "Uploading node_modules to production (2.3 GB)… from 127.0.0.1 (Javier's house)",
    es: "Subiendo node_modules a producción (2,3 GB)… desde 127.0.0.1 (casa de Javier)",
  },
  {
    at: 8300,
    effect: "trapped",
    en: "⚠️ Something is wrong. Press Cancel. (Go on.)",
    es: "⚠️ Algo va mal. Pulsa Cancelar. (Venga.)",
  },
  {
    at: 11300,
    effect: "collapse",
    en: "git revert: permission denied. Javier owns main now.",
    es: "git revert: permiso denegado. Ahora main es de Javier.",
  },
  {
    at: 14000,
    effect: "countdown",
    en: "Production self-destruct in 3… 2… 1…",
    es: "Autodestrucción de producción en 3… 2… 1…",
  },
  {
    at: 17000,
    effect: "fatality",
    en: "FATALITY · Javier wins. Flawless deploy.",
    es: "FATALITY · Javier gana. Despliegue impecable.",
  },
  {
    at: 20000,
    effect: "reveal",
    en: "🧯 Just kidding: nothing happened. No server was harmed.",
    es: "🧯 Era broma: no ha pasado nada. Ningún servidor ha sufrido daños.",
  },
];

// What Cancel and git revert answer while you are trapped. / Lo que responden Cancelar y git revert.
export const TAUNTS = [
  { en: "Cancel (really)", es: "Cancelar (de verdad)" },
  { en: "Cancel (final)", es: "Cancelar (final)" },
  { en: "Cancel (final_final)", es: "Cancelar (final_final)" },
  { en: "Cancel (v2_ok)", es: "Cancelar (v2_ok)" },
  { en: "Cancel (please)", es: "Cancelar (porfa)" },
  { en: "Cancel (Javier said no)", es: "Cancelar (Javier dice que no)" },
];

export const MAX_CANCEL_BUTTONS = 16;

/** How many Cancel buttons there are after a click: they double, up to a maximum. / Cuántos hay tras un clic. */
export const nextCancelCount = (count) => Math.min(MAX_CANCEL_BUTTONS, Math.max(1, count) * 2);
