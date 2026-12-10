// Input validation for the certificate. No DOM here, so it can be tested with Node.
// Validación de entradas del certificado. Aquí no hay DOM, así se puede testear con Node.

export const NAME_MAX = 40;

// Letters of any language, accents, numbers, spaces and . ' -
// Letras de cualquier idioma, tildes, números, espacios y . ' -
const NAME_PATTERN = new RegExp(`^[\\p{L}\\p{M}0-9 .'\\-]{0,${NAME_MAX}}$`, "u");

/** Clean name, or null if it is not valid. / Nombre limpio, o null si no es válido. */
export function parseName(raw) {
  const name = String(raw ?? "")
    .normalize("NFC")
    .replace(/\s+/g, " ")
    .trim();
  return NAME_PATTERN.test(name) ? name : null;
}

/** Only accepts known values; anything else falls back to the first one. / Solo acepta valores conocidos. */
export const parseChoice = (value, options) => (options.includes(value) ? value : options[0]);

/** Same name -> same number, always "JAV-" + 5 digits. / Mismo nombre -> mismo número, siempre "JAV-" + 5 cifras. */
export function certificateNumber(name) {
  let hash = 2847;
  for (const ch of String(name)) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  return `JAV-${String(hash % 100_000).padStart(5, "0")}`;
}

/** Safe file name: only a-z, 0-9 and dashes. / Nombre de archivo seguro: solo a-z, 0-9 y guiones. */
export function toSlug(name) {
  return String(name)
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}
