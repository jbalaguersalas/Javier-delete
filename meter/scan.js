// Collects facts from a live page for the Javierómetro. Read-only: it never changes the page
// and never sends anything anywhere.
// Recoge datos de una página para el Javierómetro. Solo lee: nunca cambia la página
// ni envía nada a ningún sitio.

const CONTROL_SELECTOR = "button, a[href], [role=button]";
const INPUT_SELECTOR = "input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea";

/** Text a screen reader would announce for an element (simplified). / Texto que leería un lector de pantalla. */
function accessibleName(el, doc) {
  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    const text = labelledBy
      .split(/\s+/)
      .map((id) => doc.getElementById(id)?.textContent ?? "")
      .join(" ");
    if (text.trim()) return text;
  }
  return (
    el.getAttribute("aria-label") ||
    el.getAttribute("title") ||
    el.textContent ||
    el.querySelector?.("img[alt]")?.getAttribute("alt") ||
    ""
  ).trim();
}

function hasLabel(input, doc) {
  if (input.getAttribute("aria-label") || input.getAttribute("aria-labelledby")) return true;
  if (input.closest("label")) return true;
  return Boolean(input.id && doc.querySelector(`label[for="${CSS.escape(input.id)}"]`));
}

function headingSkips(doc) {
  let skips = 0;
  let previous = 0;
  for (const heading of doc.querySelectorAll("h1, h2, h3, h4, h5, h6")) {
    const level = Number(heading.tagName[1]);
    if (previous && level > previous + 1) skips++;
    previous = level;
  }
  return skips;
}

/** Counts !important in stylesheets this page can read (other sites' CSS is skipped). / Cuenta !important. */
function importantRules(doc, ignore) {
  let count = 0;
  for (const sheet of doc.styleSheets) {
    if (ignore(sheet.ownerNode)) continue;
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // CSS from another site cannot be read: that's fine. / El CSS de otro sitio no se puede leer.
    }
    for (const rule of rules) count += (rule.cssText.match(/!important/g) ?? []).length;
  }
  return count;
}

/**
 * @param {Document} doc
 * @param {{ ignore?: (node: Node | null) => boolean, consoleErrors?: number }} [options]
 *   ignore: skip the Javierómetro's own elements. / ignore: salta los elementos del propio Javierómetro.
 */
export function scanPage(doc = document, { ignore = () => false, consoleErrors = 0 } = {}) {
  const all = (selector) => [...doc.querySelectorAll(selector)].filter((el) => !ignore(el));
  const images = all("img");
  const controls = all(CONTROL_SELECTOR);
  const inputs = all(INPUT_SELECTOR);
  const isHttps = doc.location?.protocol === "https:";

  return {
    images: images.length,
    imagesWithoutAlt: images.filter((img) => !img.hasAttribute("alt")).length,
    buttons: controls.length,
    unnamedControls: controls.filter((el) => !accessibleName(el, doc)).length,
    inputs: inputs.length,
    unlabelledInputs: inputs.filter((input) => !hasLabel(input, doc)).length,
    h1: all("h1").length,
    headingSkips: headingSkips(doc),
    hasLang: doc.documentElement.lang ? 1 : 0,
    hasTitle: doc.title.trim() ? 1 : 0,
    hasViewport: doc.querySelector('meta[name="viewport"]') ? 1 : 0,
    importantRules: importantRules(doc, ignore),
    inlineStyles: all("[style]").length,
    comicSans: all("body *")
      .slice(0, 2000)
      .filter((el) => /comic sans/i.test(getComputedStyle(el).fontFamily)).length,
    blankTargetsUnsafe: all('a[target="_blank"]').filter((a) => !/noopener|noreferrer/i.test(a.rel)).length,
    httpResources: isHttps
      ? all("img[src^='http:'], script[src^='http:'], link[href^='http:'], iframe[src^='http:']").length
      : 0,
    consoleErrors,
  };
}
