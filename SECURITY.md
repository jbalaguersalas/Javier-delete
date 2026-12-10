# Security / Seguridad

🌐 English below · Español más abajo

## English

Javier-delete is a static website (GitHub Pages) plus a Bash script. There is no server, no database, no login and no tracking. Nothing you type leaves your browser.

### How it is protected

| Risk | Protection |
| --- | --- |
| Code injection (XSS) | Strict **Content Security Policy**: only scripts and styles from this site, no inline code, no `eval`. The DOM is built with `textContent` / `createElement`, never `innerHTML` with dynamic data. ESLint (`no-unsanitized`) blocks it in CI. |
| Bad input in the certificate | The name is validated with an allow-list (letters, numbers, spaces, `. ' -`, max. 40) and file names are reduced to `a-z 0-9 -`. Covered by tests. |
| Data leaks | No cookies, no analytics, no external requests (`connect-src 'none'`), `referrer` disabled. Only `sessionStorage` is used, to remember the photosensitivity warning. |
| Third-party code | No runtime dependencies. Dev tools are checked with `npm audit` in CI and updated by Dependabot. |
| GitHub Actions | Minimal permissions, actions pinned to a commit SHA, untrusted text never interpolated into scripts. |
| The `javier` command | Read-only simulation. `javier css` writes a **copy** and never changes the original file. Checked with ShellCheck. |

### Reporting a vulnerability

Please **don't open a public issue**. Use [GitHub private vulnerability reporting](https://github.com/jbalaguersalas/Javier-delete/security/advisories/new). You will get an answer within 7 days.

## Español

Javier-delete es una web estática (GitHub Pages) y un script de Bash. No hay servidor, ni base de datos, ni inicio de sesión, ni rastreo. Nada de lo que escribes sale de tu navegador.

### Cómo está protegida

| Riesgo | Protección |
| --- | --- |
| Inyección de código (XSS) | **Content Security Policy** estricta: solo scripts y estilos de esta web, nada de código en línea ni `eval`. El DOM se crea con `textContent` / `createElement`, nunca con `innerHTML` y datos dinámicos. ESLint (`no-unsanitized`) lo bloquea en la CI. |
| Datos malos en el certificado | El nombre se valida con una lista de caracteres permitidos (letras, números, espacios, `. ' -`, máx. 40) y los nombres de archivo se reducen a `a-z 0-9 -`. Tiene tests. |
| Fugas de datos | Sin cookies, sin analítica, sin peticiones externas (`connect-src 'none'`) y con el `referrer` desactivado. Solo se usa `sessionStorage`, para recordar el aviso de fotosensibilidad. |
| Código de terceros | Sin dependencias en la web. Las herramientas de desarrollo se revisan con `npm audit` en la CI y Dependabot las actualiza. |
| GitHub Actions | Permisos mínimos, acciones fijadas a un SHA de commit y el texto de los usuarios nunca se mete dentro de los scripts. |
| El comando `javier` | Simulación de solo lectura. `javier css` escribe una **copia** y nunca cambia el archivo original. Revisado con ShellCheck. |

### Reportar una vulnerabilidad

Por favor, **no abras un issue público**. Usa el [reporte privado de vulnerabilidades de GitHub](https://github.com/jbalaguersalas/Javier-delete/security/advisories/new). Recibirás respuesta en 7 días.
