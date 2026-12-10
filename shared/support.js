// Donations. The ONLY place to set the Ko-fi user: write it between the quotes, e.g. "shema".
// Donaciones. El ÚNICO sitio donde poner el usuario de Ko-fi: escríbelo entre las comillas, p. ej. "shema".
export const KOFI_USER = "Shema0";

/** Ko-fi page, or null while there is no user yet. / Página de Ko-fi, o null mientras no haya usuario. */
export function kofiUrl(user = KOFI_USER) {
  const clean = String(user).trim();
  return /^[A-Za-z0-9_]{1,40}$/.test(clean) ? `https://ko-fi.com/${clean}` : null;
}

// What each donation pays for. Honest and with a joke, never a promise we can't keep.
// Para qué sirve cada donación. Honesto y con humor, nunca una promesa que no se pueda cumplir.
export const TIERS = [
  {
    emoji: "☕",
    amount: 3,
    en: "A coffee for a Javier",
    es: "Un café para un Javier",
    note: { en: "Fuel for the next Friday deploy.", es: "Gasolina para el próximo deploy de viernes." },
  },
  {
    emoji: "🧪",
    amount: 10,
    en: "Buy Javier a test",
    es: "Cómprale un test a Javier",
    note: {
      en: "He won't write it, but it's the thought that counts.",
      es: "No lo escribirá, pero la intención es lo que cuenta.",
    },
  },
  {
    emoji: "🛡",
    amount: 25,
    en: "Protect a main branch",
    es: "Protege una rama main",
    note: {
      en: "Keeps the project alive: hosting, domain, new jokes.",
      es: "Mantiene vivo el proyecto: alojamiento, dominio y chistes nuevos.",
    },
  },
];
