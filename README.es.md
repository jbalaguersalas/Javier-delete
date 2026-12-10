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

</div>

---

> **⚠️ AVISO:** Si tienes un amigo como Javier, cambia tus contraseñas, protege tu rama `main` y nunca, jamás, le des permisos de escritura.

## 📑 Índice

- [¿Quién es Javier?](#-quién-es-javier)
- [El Efecto Javier](#-el-efecto-javier)
- [Instalación](#-instalación)
- [El comando `javier`](#-el-comando-javier)
- [Demo: rompe una web con CSS](#-demo-rompe-una-web-con-css)
- [Propósitos de Año Nuevo 2027](#-propósitos-de-año-nuevo-2027)
- [Muro de la Vergüenza](#-muro-de-la-vergüenza)
- [Cómo sobrevivir a Javier](#-cómo-sobrevivir-a-javier)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

## 🧑‍💻 ¿Quién es Javier?

Javier es desarrollador. Presuntamente.

No escribe código. Escribe **incidencias**. Cada `git push` que hace es un acontecimiento histórico: el CSS cambia, la maquetación se derrumba, los tests dejan de existir y producción se convierte en una "experiencia de aprendizaje".

Este repositorio es un **homenaje al código incompleto, incorrecto y capaz de romper cualquier proyecto**. Un monumento. Una advertencia. Una conmemoración.

## 🌪️ El Efecto Javier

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
javier help              # Ayuda
```

Ejemplo:

```text
$ javier push
🔥 Javier está haciendo push...
Skipping tests (they were optional anyway)...
Replacing flexbox with <table> for 'compatibility'...
Adding !important to 4,382 CSS rules...
Force-pushing to main on a Friday at 17:59...
 + a1b2c3d...d3c2b1a main -> main (forced update)
Everything up-to-date. (esto es mentira)
```

> 🛡️ `javier` es **inofensivo**: `push` es solo una simulación y `css` siempre trabaja sobre una **copia** (`pagina.javier.html`). Tus archivos originales nunca se tocan. Javier nunca sería tan cuidadoso.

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

Abre [`demo/index.html`](demo/index.html) en el navegador y pulsa el botón **`git push --javier`**. Púlsalo otra vez para revertir. (En la vida real no se puede.)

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
e5f6a7b  pequeño cambio de css       (2.847 archivos modificados)
f6a7b8c  revert revert revert
0a1b2c3  final_final_v2_ok_ESTE_SI
```

## 🛡️ Cómo sobrevivir a Javier

- ✅ Activa la **protección de rama** en `main`.
- ✅ Exige **revisión de pull requests** (de alguien que no sea Javier).
- ✅ Bloquea los **force push**.
- ✅ Usa CI y exige que pase antes de hacer merge.
- ✅ Haz copias de seguridad. Muchas copias.
- ✅ Esconde las claves de producción. Sobre todo, de Javier.

## 🤝 Contribuir

¿Tienes una historia de Javier? Abre un issue o un pull request con:

- Nuevas excusas para `javier excuse`
- Nuevas formas de romper el CSS en `javier.css`
- Commits legendarios para el Muro de la Vergüenza

Regla: **nunca** hagas push directo a `main`. No somos Javier.

## 📄 Licencia

**Tipo WTFPL**: haz lo que quieras, pero si tu proyecto se rompe, la culpa es de Javier.

---

<div align="center">

_Hecho con 💀 y `!important` en honor a Javier._

**[@jbalaguersalas](https://github.com/jbalaguersalas)**

</div>
