# Security / Seguridad

🌐 English below · Español más abajo

## English

The-last-Push-ByJavier is a static website (GitHub Pages) plus a Bash script. There is no server, no database, no login and no tracking. Nothing you type leaves your browser.

### How it is protected

| Risk | Protection |
| --- | --- |
| Code injection (XSS) | Strict **Content Security Policy**: only scripts and styles from this site, no inline code, no `eval`. The DOM is built with `textContent` / `createElement`, never `innerHTML` with dynamic data. ESLint (`no-unsanitized`) blocks it in CI. |
| Bad input in the certificate | The name is validated with an allow-list (letters, numbers, spaces, `. ' -`, max. 40) and file names are reduced to `a-z 0-9 -`. Covered by tests. |
| Data leaks | No cookies, no analytics, no external requests (`connect-src 'none'`), `referrer` disabled. Only two small values are stored in your browser: `sessionStorage` remembers the photosensitivity warning, and `localStorage` keeps your game record (one number). If storage is blocked, everything still works. |
| Third-party code | No runtime dependencies. Dev tools are checked with `npm audit` in CI and updated by Dependabot. |
| GitHub Actions | Minimal permissions, actions pinned to a commit SHA, untrusted text never interpolated into scripts. |
| The `javier` command | Simulations, plus `javier css` (writes a **new copy**, never overwrites) and `javier blame` (only reads git; control characters in commit messages are removed so they can't inject terminal codes). Checked with ShellCheck and tests. |

### Reporting a vulnerability

Please **don't open a public issue**. Use [GitHub private vulnerability reporting](https://github.com/jbalaguersalas/The-last-Push-ByJavier/security/advisories/new). You will get an answer within 7 days.

## Español

The-last-Push-ByJavier es una web estática (GitHub Pages) y un script de Bash. No hay servidor, ni base de datos, ni inicio de sesión, ni rastreo. Nada de lo que escribes sale de tu navegador.

### Cómo está protegida

| Riesgo | Protección |
| --- | --- |
| Inyección de código (XSS) | **Content Security Policy** estricta: solo scripts y estilos de esta web, nada de código en línea ni `eval`. El DOM se crea con `textContent` / `createElement`, nunca con `innerHTML` y datos dinámicos. ESLint (`no-unsanitized`) lo bloquea en la CI. |
| Datos malos en el certificado | El nombre se valida con una lista de caracteres permitidos (letras, números, espacios, `. ' -`, máx. 40) y los nombres de archivo se reducen a `a-z 0-9 -`. Tiene tests. |
| Fugas de datos | Sin cookies, sin analítica, sin peticiones externas (`connect-src 'none'`) y con el `referrer` desactivado. Solo se guardan dos datos pequeños en tu navegador: `sessionStorage` recuerda el aviso de fotosensibilidad y `localStorage` guarda tu récord del juego (un número). Si el almacenamiento está bloqueado, todo sigue funcionando. |
| Código de terceros | Sin dependencias en la web. Las herramientas de desarrollo se revisan con `npm audit` en la CI y Dependabot las actualiza. |
| GitHub Actions | Permisos mínimos, acciones fijadas a un SHA de commit y el texto de los usuarios nunca se mete dentro de los scripts. |
| El comando `javier` | Simulaciones, además de `javier css` (escribe una **copia nueva**, nunca sobrescribe) y `javier blame` (solo lee git; quita los caracteres de control de los mensajes de commit para que no puedan meter códigos en la terminal). Revisado con ShellCheck y tests. |

### Reportar una vulnerabilidad

Por favor, **no abras un issue público**. Usa el [reporte privado de vulnerabilidades de GitHub](https://github.com/jbalaguersalas/The-last-Push-ByJavier/security/advisories/new). Recibirás respuesta en 7 días.
