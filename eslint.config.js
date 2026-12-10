import js from "@eslint/js";
import noUnsanitized from "eslint-plugin-no-unsanitized";
import globals from "globals";

export default [
  { ignores: ["node_modules/"] },
  js.configs.recommended,
  // Blocks innerHTML, outerHTML, insertAdjacentHTML and document.write with dynamic content.
  // Bloquea innerHTML, outerHTML, insertAdjacentHTML y document.write con contenido dinámico.
  noUnsanitized.configs.recommended,
  {
    files: ["demo/**/*.js", "certificate/**/*.js", "game/**/*.js", "shared/**/*.js", "meter/**/*.js", "home.js"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["tests/**/*.js", "eslint.config.js"],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-script-url": "error",
      eqeqeq: ["error", "smart"],
      "prefer-const": "error",
      "no-var": "error",
    },
  },
];
