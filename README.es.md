<div align="center">

# 💀 Javier-delete

### _Un `git push`. Cero supervivientes._

🌐 [English](README.md) | **Español**

![build](https://img.shields.io/badge/build-en%20llamas-red)
![tests](https://img.shields.io/badge/tests-%C2%BFqu%C3%A9%20tests%3F-orange)
![coverage](https://img.shields.io/badge/cobertura-0%25-critical)
![css](https://img.shields.io/badge/CSS-!important-ff00ff)
![deploys](https://img.shields.io/badge/despliegues-solo%20viernes-yellow)
![works on](https://img.shields.io/badge/funciona%20en-mi%20m%C3%A1quina-brightgreen)
![license](https://img.shields.io/badge/licencia-MIT-blue)

**[🏠 Web](https://jbalaguersalas.github.io/Javier-delete/)** · **[▶️ Demo online](https://jbalaguersalas.github.io/Javier-delete/demo/)** · **[🔥 El comando](#-el-comando-javier)** · **[🪦 El último push](#-el-último-push)** · **[🎮 Juego](https://jbalaguersalas.github.io/Javier-delete/game/)** · **[🏅 Certificado](https://jbalaguersalas.github.io/Javier-delete/certificate/)** · **[🐛 Reportar un bug](https://github.com/jbalaguersalas/Javier-delete/issues/new/choose)**

</div>

<p align="center">
  <img src="assets/javier-push.gif" alt="Una web limpia antes y después de un push de Javier" width="720">
</p>

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/demo/"><b>👉 Pruébalo tú mismo: sé Javier durante un clic 👈</b></a>
</p>

---

> **⚠️ AVISO:** Si tienes un amigo como Javier, cambia tus contraseñas, protege tu rama `main` y nunca, jamás, le des permisos de escritura.

## 📑 Índice

- [¿Quién es Javier?](#-quién-es-javier)
- [El Efecto Javier](#-el-efecto-javier)
- [Instalación](#-instalación)
- [El comando `javier`](#-el-comando-javier)
- [Demo: rompe una web con CSS](#-demo-rompe-una-web-con-css)
- [Mientras tanto, Javier...](#-mientras-tanto-javier)
- [Juego: Atrapa a Javier](#-juego-atrapa-a-javier)
- [Certificado: Sobreviví a Javier](#-certificado-sobreviví-a-javier)
- [Propósitos de Año Nuevo 2027](#-propósitos-de-año-nuevo-2027)
- [Muro de la Vergüenza](#-muro-de-la-vergüenza)
- [El último push](#-el-último-push)
- [Los bugs de Javier](#-los-bugs-de-javier)
- [Cómo sobrevivir a Javier](#-cómo-sobrevivir-a-javier)
- [¿Tú también tienes un Javier?](#-tú-también-tienes-un-javier)
- [Contribuir](#-contribuir)
- [Seguridad](#-seguridad)
- [Licencia](#-licencia)

## 👤 ¿Quién es Javier?

Javier es desarrollador. Presuntamente.

No escribe código. Escribe **incidencias**. Cada `git push` que hace es un acontecimiento histórico: el CSS cambia, la maquetación se derrumba, los tests dejan de existir y producción se convierte en una "experiencia de aprendizaje".

Este repositorio es un **homenaje al código incompleto, incorrecto y capaz de romper cualquier proyecto**. Un monumento. Una advertencia. Una conmemoración.

## 🌀 El Efecto Javier

| Antes de Javier | Después de Javier |
| --- | --- |
| Maquetación limpia | Todo girado 1,5° |
| Tipografía moderna | Comic Sans. En todas partes. |
| Colores neutros | Rayas amarillas, magenta y cian |
| Botones que funcionan | Botones que huyen de ti |
| 100% de cobertura de tests | `// TODO: tests` |
| `main` protegida | `git push --force` un viernes a las 17:59 |
| Commit: `feat: add login` | Commit: `final_final_v2_ok` |

## 📦 Instalación

```bash
git clone https://github.com/jbalaguersalas/Javier-delete.git
cd Javier-delete
chmod +x bin/javier
```

Opcional, para invocar a Javier desde cualquier sitio:

```bash
export PATH="$PATH:$(pwd)/bin"
```

## 🔥 El comando `javier`

```bash
javier push              # Simula un push de Javier
javier css pagina.html   # Crea una copia "javierizada" de cualquier web
javier excuse            # Excusa aleatoria
javier resolution        # Propósitos de Año Nuevo de Javier
javier bugs              # Bug aleatorio del catálogo oficial
javier last-push         # Revive "El último push", con derretimiento de colores al final (--calm: sin él)
javier blame [autor]     # Analiza TU historial real de git: ¿cuál es tu "nivel Javier"?
javier help              # Ayuda
```

En acción (`javier push` y `javier last-push`):

<p align="center">
  <img src="assets/javier-terminal.gif" alt="Terminal ejecutando javier push y javier last-push" width="720">
</p>

> 🛡️ `javier` es **inofensivo**: `push` es solo una simulación y `css` siempre trabaja sobre una **copia** (`pagina.javier.html`). Tus archivos originales nunca se tocan. Javier nunca sería tan cuidadoso.

### 🕵️ `javier blame`: ¿cuánto Javier eres?

Ejecútalo dentro de **cualquier** proyecto con git. Lee el historial real (solo lectura, no cambia nada) y calcula tu **nivel Javier**:

```text
$ javier blame
🕵️  javier blame · tu-proyecto

Analizando 8 commits...

   62%  ████████████░░░░░░░░  😴 Mensajes vagos ("fix", "final"...) (5)
   25%  █████░░░░░░░░░░░░░░░  🍻 Viernes desde las 17:00 (2)
   25%  █████░░░░░░░░░░░░░░░  🌙 De 00:00 a 05:00 (2)
   37%  ███████░░░░░░░░░░░░░  🏖️  Fines de semana (3)
   12%  ██░░░░░░░░░░░░░░░░░░  ↩️  Reverts (1)

🏆 Mensaje más repetido: "fix" ×3
📦 Commit más grande: 8bda7b8 "fix" (31 archivos)

Nivel Javier: 100%  ████████████████████
💀 EL Javier. Escondan las claves de producción.
```

| Nivel | Veredicto |
| --- | --- |
| 0-14 % | 🧘 No eres un Javier. Tu equipo tiene suerte. |
| 15-34 % | 🐣 Javier junior. Todo empieza con un "fix". |
| 35-59 % | 🔥 Javier senior. Tu tech lead se sabe tu nombre. |
| 60-100 % | 💀 EL Javier. Escondan las claves de producción. |

¿Solo una persona? `javier blame "Javier"` filtra por autor. Comparte tu nota en el [Muro de los Javieres](#-tú-también-tienes-un-javier).

## 🎨 Demo: rompe una web con CSS

Toda la magia está en [`javier.css`](javier.css). Añádelo a **cualquier** web y quedará exactamente como si Javier acabara de hacer push:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jbalaguersalas/Javier-delete@main/javier.css">
```

Qué hace:

- 🔤 Todas las fuentes pasan a **Comic Sans**
- 🌈 Fondo de rayas psicodélicas
- 🔄 Los títulos giran sin parar
- 🙃 Toda la página queda torcida
- 🏃 Los botones y enlaces huyen
- 🖼️ Imágenes invertidas y temblando
- 📢 Un banner fijo: _"git push --force by Javier · it works on my machine"_

Abre [la demo online](https://jbalaguersalas.github.io/Javier-delete/demo/) y elige tu nivel de destrucción:

| Botón | Qué pasa |
| --- | --- |
| `git push` | El clásico: Comic Sans, rayas y títulos girando. **37 bugs.** |
| `git push --force` | Las tarjetas salen volando, el texto se emborrona y el botón "Comprar" se escapa. **412 bugs.** |
| `☢️ The Last Push` | Derretimiento total de colores. **Bugs: ∞.** Mira abajo. |
| `git revert` | Lo deshace todo... cuando funciona. A veces falla: _"Javier ha hecho push encima"_. |

### ☢️ El último push, en directo

<p align="center">
  <img src="assets/javier-meltdown.gif" alt="El último push: la web se derrite en colores, ventanas de error y una pantalla azul" width="720">
</p>

Qué pasa, en 7 segundos:

- 🌈 **Los colores se vuelven locos:** toda la página recorre todos los tonos, con una capa arcoíris que invierte todo lo que toca.
- 📺 **Glitch de televisión:** líneas de barrido y franjas invertidas que saltan por la pantalla.
- 🪟 **Ventanas de error por todas partes:** _"Segmentation fault"_, _"Merge conflict in: EVERYTHING"_, _"¿Seguro que quieres borrar producción? Javier: yes"_.
- 🔤 **El texto se pudre** letra a letra, y las palabras se convierten en `JAVIER`.
- 🖥️ **Una consola se desborda** con `FATAL git reset --hard HEAD~47`.
- 💀 **Lluvia de calaveras, bichos y fuego.** El cursor se convierte en un 🐛.
- 📉 **El contador de bugs** sube hasta **∞** y el título de la pestaña parpadea _"💀 JAVIER WAS HERE 💀"_.
- 🟦 **El final:** una pantalla azul de la muerte. _"Tu web ha tenido un problema por culpa de Javier"_, atascada en el 47 %.
- ↩️ **`git revert`** lo devuelve todo a la normalidad... **al segundo intento**. El primero siempre falla.

> ⚠️ **Fotosensibilidad:** antes de empezar, la demo muestra un aviso y pide confirmación. Si tu sistema tiene activado "reducir movimiento", los efectos son mucho más suaves.

## 📱 Mientras tanto, Javier...

Mientras la web arde, **¿dónde está Javier?** La demo te lo dice en directo, y puedes espiar su móvil.

- 👀 **"Javier ahora"** cambia cada 3 segundos: _viendo el partido_, _haciendo scroll en 𝕏_, _"compilando" (FIFA)_... Cuando producción se rompe, va a peor: _"¡GOOOOL! (producción arde)"_.
- 📱 **Pulsa "Espiar a Javier"** para abrir su móvil, con tres apps:

| App | Qué ves |
| --- | --- |
| 𝕏 | Javier tuiteando _"Recién subido un pequeño fix de CSS 😎"_ mientras todo internet pregunta _"¿Quién ha hecho push a main un viernes?"_ |
| ⚽ | Un partido en directo: **Javier FC contra Deadline United**. Goles, tarjetas y una roja para el servidor de producción. |
| 💬 | Slack, **silenciado hasta el lunes**. Mensajes de la tech lead, de QA y del CEO (_"¿Quién es Javier?"_). Visto: nunca. El contador de mensajes sin leer se dispara cuando rompes la web. |

## 🎮 Juego: Atrapa a Javier

Javier aparece en los servidores de producción listo para hacer push. **Tienes 30 segundos para pararlo.**

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/game/"><b>👉 Jugar ahora 👈</b></a>
</p>

- 😈 **JAVIER** (rojo, borde continuo): dale antes de que haga push. Cada push que se le escapa daña producción.
- 🧪 **TEAM** (verde, borde discontinuo): **no le des**. Está escribiendo tests. Pierdes puntos.
- 🔥 **Combos:** pilla a varios seguidos para ganar puntos extra.
- ⏱️ Cada vez va más rápido. Si producción llega al **100 % de daño**, pierdes: _500 Internal Server Error_.
- 🏆 Tu récord se guarda en tu navegador. Rangos: ☕ Becario · 🐣 Junior · 🛡️ Senior · 🏆 Cazador de Javieres.

Se juega con el ratón, tocando en el móvil o con el **teclado numérico** (7 8 9 = fila de arriba, 1 2 3 = fila de abajo).

## 🏅 Certificado: Sobreviví a Javier

¿Has sobrevivido a un Javier? Consigue tu certificado oficial.

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/certificate/"><b>👉 Consigue tu certificado 👈</b></a>
</p>

1. Escribe tu nombre.
2. Elige a qué sobreviviste: _El último push_, _un `--force` en viernes_, _2.847 líneas de `!important`_...
3. Descárgalo en PNG o compártelo. Perfecto para LinkedIn.

Lleva número de certificado, fecha, la firma (muy desordenada) de Javier, la firma de Shema y un sello oficial de **SUPERVIVIENTE**. En español o en inglés.

> 🔒 El certificado se crea **en tu navegador**. Tu nombre no se envía a ningún sitio.

**Bookmarklet:** crea un marcador con esta URL y haz clic en él en cualquier web:

```js
javascript:(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/jbalaguersalas/Javier-delete@main/javier.css';document.head.appendChild(l)})()
```

## 🎆 Propósitos de Año Nuevo 2027

Javier se ha comprometido con la comunidad. Este año va a:

1. Hacer push directo a `main`. Las ramas son para los árboles.
2. No escribir ni un solo test.
3. Usar mensajes de commit como `fix`, `fix2`, `final`, `final_final`.
4. Usar `!important` como signo de puntuación.
5. Desplegar los viernes. **Solo** los viernes.
6. Dejar todas las funciones a medias.
7. Resolver los conflictos de merge borrando el código del otro.
8. Subir `node_modules`. Sus 2,3 GB enteros.

## 🏆 Muro de la Vergüenza

Algunos de los commits más legendarios de Javier:

```text
a1b2c3d  fix
b2c3d4e  fix otra vez
c3d4e5f  ahora sí funciona (no funciona)
d4e5f6a  quitados los tests porque fallaban
e5f6a7b  small fix                (el de "El último push")
f6a7b8c  revert revert revert
0a1b2c3  final_final_v2_ok_ESTE_SI
```

## 🪦 El último push

> _"Es solo un pequeño cambio de CSS."_ — Javier, 17:58, viernes 31 de diciembre de 2027

**Informe oficial de incidencia · Gravedad: 💀💀💀💀💀**

Era Nochevieja. La oficina estaba vacía. Todos se iban a casa a comerse las uvas. Todos menos Javier.

| Hora | Qué pasó |
| --- | --- |
| **17:58** | Javier abre `styles.css`. "Solo una línea", dice. |
| **17:59** | Añade `* { position: absolute !important; }`. |
| **17:59** | `git commit -m "small fix"` |
| **18:00** | `git push --force origin main` |
| **18:00** | La CI falla. Javier desactiva la CI. |
| **18:01** | Todos los elementos de la web están ahora en la esquina superior izquierda. A la vez. Apilados. |
| **18:03** | El botón de "Comprar" está girando. Nadie puede pulsarlo. Ventas: 0. |
| **18:05** | El logo está boca abajo, en Comic Sans y mide 400 px. |
| **18:10** | Llama el cliente. Javier responde: _"En mi máquina funciona."_ |
| **18:15** | Javier intenta revertir. Ejecuta `git reset --hard HEAD~47`. |
| **18:16** | Desaparecen los últimos 47 commits de 6 desarrolladores. |
| **18:20** | Javier apaga el portátil. "Es un problema de caché." |
| **23:59** | Los servidores reciben el Año Nuevo con un `500 Internal Server Error`. |
| **00:00** | Javier, comiéndose las uvas, escribe su primer propósito: _"Hacer más push."_ |

### El diff

```diff
- .header { display: flex; justify-content: space-between; }
- .button { padding: 12px 20px; border-radius: 8px; }
- body    { font-family: system-ui, sans-serif; }
+ * { position: absolute !important; font-family: "Comic Sans MS" !important; }
+ .button { animation: spin 0.1s infinite; }
+ /* TODO: arreglar luego */
```

`1 file changed, 2,847 insertions(+), 12,394 deletions(-)`

### Causa raíz

**Javier.**

### Lecciones aprendidas

- Nunca hagas push un viernes.
- Nunca hagas push en festivo.
- Nunca hagas push un viernes que además es festivo.
- Nunca dejes que Javier haga push. Jamás.

> 🕯️ _En memoria de los 47 commits que nos dejaron aquella noche. Estabais testeados, revisados y aprobados. Merecíais algo mejor._

## 🐛 Los bugs de Javier

> _"No es un bug. Es una feature."_ — Javier, todas y cada una de las veces

Javier no crea bugs. Los **cría**. Este es el catálogo oficial de especies descubiertas en su código:

| ID | Bug | Gravedad | Estado | Javier dice |
| --- | --- | --- | --- | --- |
| **JAV-001** | El login acepta cualquier contraseña, siempre que sea incorrecta | 💀💀💀💀💀 | No se arreglará | "Es más inclusivo." |
| **JAV-002** | El botón "Guardar" borra el documento | 💀💀💀💀💀 | Feature | "Así ahorra espacio." |
| **JAV-003** | El footer aparece arriba de la página | 💀💀💀 | Abierto desde 2019 | "Es una decisión de diseño." |
| **JAV-004** | El modo oscuro solo funciona de día | 💀💀 | Funciona como se espera | "El modo noche es premium." |
| **JAV-005** | Los precios se muestran en pesetas | 💀💀💀💀 | Investigando | "Lo retro está de moda." |
| **JAV-006** | Cada clic abre 3 pestañas nuevas | 💀💀💀 | Cerrado (por Javier) | "Más engagement." |
| **JAV-007** | La app solo funciona en el portátil de Javier | 💀💀💀💀💀 | No se puede reproducir | "En mi máquina funciona." |
| **JAV-008** | `console.log("aaaaaa")` en producción, 40.000 veces por segundo | 💀💀 | Ignorado | "Es para el log." |
| **JAV-009** | La fecha muestra el año 1970 | 💀💀💀 | Duplicado | "El tiempo es relativo." |
| **JAV-010** | Arreglar un bug crea dos nuevos | ♾️ | Infinito | "Eso es progreso." |

### Ciclo de vida de un bug (edición Javier)

```mermaid
flowchart LR
    A[🐛 Bug reportado] --> B["No lo puedo reproducir"]
    B --> C[🐛 Bug reportado otra vez]
    C --> D["Es un problema de caché"]
    D --> E["try/catch {}"]
    E --> F["'Arreglado' (comentado)"]
    F --> G[git push --force]
    G --> H[🐛🐛 2 bugs nuevos]
    H --> A
```

### La caja de herramientas de depuración de Javier

```js
try {
  todo();
} catch (e) {
  // ignorar
}
```

```css
.bug {
  display: none !important; /* arreglado */
}
```

```js
if (bug) {
  bug = false; // solucionado
}
```

### Estadísticas de bugs

| Métrica | Valor |
| --- | --- |
| Bugs creados por commit | 3,7 |
| Bugs arreglados por commit | 0,2 |
| Bugs arreglados que crearon bugs nuevos | 100% |
| Tiempo medio para cerrar un bug | Nunca |
| Bugs cerrados como "a mí me funciona" | 98% |
| Bugs que en realidad son features | Según Javier, todos |

> 🐞 _Dato curioso: varios entomólogos han pedido estudiar los repositorios de Javier. Han descubierto 14 especies nuevas._

## 🧯 Cómo sobrevivir a Javier

- ✅ Activa la **protección de rama** en `main`.
- ✅ Exige **revisión de pull requests** (de alguien que no sea Javier).
- ✅ Bloquea los **force push**.
- ✅ Usa CI y exige que pase antes de hacer merge.
- ✅ Haz copias de seguridad. Muchas copias.
- ✅ Esconde las claves de producción. Sobre todo, de Javier.

## 🫵 ¿Tú también tienes un Javier?

Todo el mundo tiene un Javier. A lo mejor trabajas con uno. A lo mejor **eres** uno. Comparte tu historia aquí.

### Muro de los Javieres

| Historia | Tamaño de la empresa | Daños | Enviada por |
| --- | --- | --- | --- |
| _"Corrigió una errata del README y desapareció la base de datos de producción."_ | 12 personas | 💀💀💀💀 | Anónimo |
| _"Me dijo 'confía en mí, soy senior'. Llevaba 3 semanas programando."_ | 40 personas | 💀💀💀 | Anónimo |
| _Tu historia aquí_ | | | [Añade la tuya ↓](#cómo-añadir-tu-historia) |

### Cómo añadir tu historia

1. Haz un fork de este repo (al contrario que Javier, no hagas push a `main`).
2. Añade una fila a la tabla **Muro de los Javieres**, en `README.es.md` y, si puedes, también en `README.md`.
3. Abre un pull request. Lo revisará una persona (no Javier).

También puedes reportar lo que ha roto tu Javier con el [**formulario 🐛 Bug de Javier**](https://github.com/jbalaguersalas/Javier-delete/issues/new/choose). Javier bot le pone un número JAV-xxx y responde con una de sus excusas.

> 🙏 Cambia los nombres. La idea es reírse, no señalar a nadie. Menos a Javier.

## 🤝 Contribuir

Otras formas de ayudar:

- Nuevas excusas para `javier excuse`
- Nuevas formas de romper el CSS en `javier.css`
- Commits legendarios para el Muro de la Vergüenza

Regla: **nunca** hagas push directo a `main`. No somos Javier.

### Para desarrolladores

HTML, CSS y módulos de JavaScript sin más. Sin framework y sin paso de compilación.

```text
demo/          La demo: index.html + demo.css + js/ (main, meltdown, phone, content)
index.html     Portada (home.css + home.js: el marcador para arrastrar)
shared/        theme.css (estilo común) + utils.js (DOM seguro, temporizadores, almacenamiento seguro)
certificate/   El certificado: index.html + certificate.css + certificate.js + validation.js
game/          El juego: index.html + game.css + game.js (pantalla) + game-logic.js (reglas, con tests)
bin/javier     El comando (Bash)
javier.css     El CSS que rompe cualquier web
tests/         Tests (node:test): reglas del juego, validación, utilidades y el CLI de bash
```

```bash
npm install      # solo herramientas de desarrollo: ESLint y Prettier
npm run check    # lint + formato + tests (lo mismo que la CI)
npm run format   # arregla el formato
```

Cada push y pull request pasa por la **CI**: ESLint, Prettier, tests, ShellCheck y `npm audit`. Los chistes viven en `demo/js/content.js`, así que puedes añadir nuevos sin tocar la lógica.

## 🔒 Seguridad

Irónicamente, este proyecto se toma la seguridad en serio. Javier no tiene acceso.

- **Content Security Policy** en todas las páginas: solo código de esta web, nada en línea, nada de `eval` y ninguna petición externa.
- **Sin XSS:** la página se construye con `textContent` y `createElement`, nunca con `innerHTML`. Una regla de lint (`no-unsanitized`) lo bloquea en la CI.
- **Entradas validadas:** el certificado solo acepta letras, números, espacios y `. ' -` (máx. 40). Con tests.
- **Sin recogida de datos:** sin cookies, sin analítica y sin servidor. Todo pasa en tu navegador.
- **GitHub Actions seguras:** permisos mínimos, acciones fijadas a una versión concreta, y el bot nunca ejecuta código de las pull requests.
- **Dependabot** mantiene las herramientas al día.

¿Has encontrado una vulnerabilidad? Lee [SECURITY.md](SECURITY.md) y repórtala en privado.

## 📄 Licencia

[MIT](LICENSE) © 2026 **Shema**. Haz lo que quieras, pero si tu proyecto se rompe, la culpa es de Javier.

---

<div align="center">

_Hecho con 💀 y `!important` en honor a Javier._

**© 2026 Shema** · [@jbalaguersalas](https://github.com/jbalaguersalas)

</div>
