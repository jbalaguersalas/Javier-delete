<div align="center">

# 💀 Javier-delete

### _One `git push`. Zero survivors._

🌐 **English** | [Español](README.es.md)

![build](https://img.shields.io/badge/build-on%20fire-red)
![tests](https://img.shields.io/badge/tests-what%20tests%3F-orange)
![coverage](https://img.shields.io/badge/coverage-0%25-critical)
![css](https://img.shields.io/badge/CSS-!important-ff00ff)
![deploys](https://img.shields.io/badge/deploys-fridays%20only-yellow)
![works on](https://img.shields.io/badge/works%20on-my%20machine-brightgreen)
![license](https://img.shields.io/badge/license-MIT-blue)

**[🏠 Website](https://jbalaguersalas.github.io/Javier-delete/)** · **[▶️ Live demo](https://jbalaguersalas.github.io/Javier-delete/demo/)** · **[🔥 The command](#-the-javier-command)** · **[🪦 The Last Push](#-the-last-push)** · **[🎮 Game](https://jbalaguersalas.github.io/Javier-delete/game/)** · **[🏅 Certificate](https://jbalaguersalas.github.io/Javier-delete/certificate/)** · **[🐛 Report a bug](https://github.com/jbalaguersalas/Javier-delete/issues/new/choose)**

</div>

<p align="center">
  <img src="assets/javier-push.gif" alt="A clean website before and after a Javier push" width="720">
</p>

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/demo/"><b>👉 Try it yourself: be Javier for one click 👈</b></a>
</p>

---

> **⚠️ WARNING:** If you have a friend like Javier, change your passwords, protect your `main` branch and never, ever, give him write access.

## 📑 Table of Contents

- [Who is Javier?](#-who-is-javier)
- [The Javier Effect](#-the-javier-effect)
- [Installation](#-installation)
- [The `javier` command](#-the-javier-command)
- [Live demo: break a website with CSS](#-live-demo-break-a-website-with-css)
- [Meanwhile, Javier...](#-meanwhile-javier)
- [Game: Catch Javier](#-game-catch-javier)
- [Certificate: I survived Javier](#-certificate-i-survived-javier)
- [New Year's Resolutions 2027](#-new-years-resolutions-2027)
- [Hall of Shame](#-hall-of-shame)
- [The Last Push](#-the-last-push)
- [Javier's Bugs](#-javiers-bugs)
- [How to survive Javier](#-how-to-survive-javier)
- [Do you have a Javier too?](#-do-you-have-a-javier-too)
- [Contributing](#-contributing)
- [Security](#-security)
- [License](#-license)

## 👤 Who is Javier?

Javier is a developer. Allegedly.

He doesn't write code. He writes **incidents**. Every `git push` he makes is a historic event: the CSS changes, the layout collapses, the tests stop existing and production becomes a "learning experience".

This repository is a **tribute to incomplete, incorrect code that can break any project**. A monument. A warning. A commemoration.

## 🌀 The Javier Effect

| Before Javier | After Javier |
| --- | --- |
| Clean layout | Everything rotated 1.5° |
| Modern font | Comic Sans. Everywhere. |
| Neutral colours | Yellow, magenta and cyan stripes |
| Working buttons | Buttons that run away from you |
| 100% test coverage | `// TODO: tests` |
| `main` protected | `git push --force` on Friday at 17:59 |
| Commit: `feat: add login` | Commit: `final_final_v2_ok` |

## 📦 Installation

```bash
git clone https://github.com/jbalaguersalas/Javier-delete.git
cd Javier-delete
chmod +x bin/javier
```

Optional, to summon Javier from anywhere:

```bash
export PATH="$PATH:$(pwd)/bin"
```

## 🔥 The `javier` command

```bash
javier push              # Simulate a Javier push
javier css page.html     # Create a "javierized" copy of any web page
javier excuse            # Get a random excuse
javier resolution        # Javier's New Year's resolutions
javier bugs              # Random bug from the official catalogue
javier last-push         # Relive "The Last Push", ending in a colour meltdown (--calm: without it)
javier blame [author]    # Analyse YOUR real git history: what's your "Javier level"?
javier help              # Help
```

In action (`javier push` and `javier last-push`):

<p align="center">
  <img src="assets/javier-terminal.gif" alt="Terminal running javier push and javier last-push" width="720">
</p>

> 🛡️ `javier` is **harmless**: `push` is only a simulation and `css` always works on a **copy** (`page.javier.html`). Your original files are never touched. Javier would never be this careful.

### 🕵️ `javier blame`: how Javier are you?

Run it inside **any** git project. It reads the real history (read-only, it changes nothing) and calculates your **Javier level**:

```text
$ javier blame
🕵️  javier blame · your-project

Analysing 8 commits...

   62%  ████████████░░░░░░░░  😴 Lazy messages ("fix", "final"...) (5)
   25%  █████░░░░░░░░░░░░░░░  🍻 Friday from 17:00 (2)
   25%  █████░░░░░░░░░░░░░░░  🌙 From 00:00 to 05:00 (2)
   37%  ███████░░░░░░░░░░░░░  🏖️  Weekends (3)
   12%  ██░░░░░░░░░░░░░░░░░░  ↩️  Reverts (1)

🏆 Most repeated message: "fix" ×3
📦 Biggest commit: 8bda7b8 "fix" (31 files)

Javier level: 100%  ████████████████████
💀 THE Javier. Hide the production keys.
```

| Level | Verdict |
| --- | --- |
| 0-14% | 🧘 Not a Javier. Your team is lucky. |
| 15-34% | 🐣 Javier junior. It starts with one "fix". |
| 35-59% | 🔥 Javier senior. Your tech lead knows your name. |
| 60-100% | 💀 THE Javier. Hide the production keys. |

Only one person? `javier blame "Javier"` filters by author. Share your score in the [Wall of Javiers](#-do-you-have-a-javier-too).

## 🎨 Live demo: break a website with CSS

All the magic lives in [`javier.css`](javier.css). Add it to **any** web page and it will look exactly like Javier just pushed to it:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jbalaguersalas/Javier-delete@main/javier.css">
```

What it does:

- 🔤 Every font becomes **Comic Sans**
- 🌈 Psychedelic striped background
- 🔄 Headings spin forever
- 🙃 The whole page is tilted
- 🏃 Buttons and links run away
- 🖼️ Images inverted and shaking
- 📢 A permanent banner: _"git push --force by Javier · it works on my machine"_

Open [the live demo](https://jbalaguersalas.github.io/Javier-delete/demo/) and choose your level of destruction:

| Button | What happens |
| --- | --- |
| `git push` | The classic: Comic Sans, stripes, spinning headings. **37 bugs.** |
| `git push --force` | Cards fly away, text blurs and the "Buy" button escapes. **412 bugs.** |
| `☢️ The Last Push` | Total colour meltdown. **Bugs: ∞.** See below. |
| `git revert` | Undoes everything... when it works. Sometimes it fails: _"Javier pushed on top"_. |

### ☢️ The Last Push, live

<p align="center">
  <img src="assets/javier-meltdown.gif" alt="The Last Push: the website melts into colours, error popups and a blue screen" width="720">
</p>

What happens, in 7 seconds:

- 🌈 **Colours go crazy:** the whole page spins through every hue, with a rainbow layer that inverts everything it touches.
- 📺 **TV glitch:** scanlines and inverted bands jumping across the screen.
- 🪟 **Error popups everywhere:** _"Segmentation fault"_, _"Merge conflict in: EVERYTHING"_, _"Are you sure you want to delete production? Javier: yes"_.
- 🔤 **The text rots** letter by letter, and words turn into `JAVIER`.
- 🖥️ **A console floods** with `FATAL git reset --hard HEAD~47`.
- 💀 **Rain of skulls, bugs and fire.** The cursor becomes a 🐛.
- 📉 **The bug counter** races to **∞** and the browser tab title flashes _"💀 JAVIER WAS HERE 💀"_.
- 🟦 **The finale:** a blue screen of death. _"Your website ran into a problem caused by Javier"_, stuck at 47%.
- ↩️ **`git revert`** brings everything back... **on the second try**. The first one always fails.

> ⚠️ **Photosensitivity:** before starting, the demo shows a warning and asks for confirmation. If your system has "reduce motion" turned on, the effects are much calmer.

## 📱 Meanwhile, Javier...

While the website burns, **where is Javier?** The demo tells you live, and you can spy on his phone.

- 👀 **"Javier now"** changes every 3 seconds: _watching the match_, _scrolling 𝕏_, _"compiling" (FIFA)_... When production breaks, it gets worse: _"GOOOOL! (production is on fire)"_.
- 📱 **Press "Spy on Javier"** to open his phone, with three apps:

| App | What you see |
| --- | --- |
| 𝕏 | Javier tweeting _"Just shipped a small CSS fix 😎"_ while the whole internet asks _"Who pushed to main on a Friday?"_ |
| ⚽ | A live match: **Javier FC vs Deadline United**. Goals, cards and a red card for the production server. |
| 💬 | Slack, **muted until Monday**. Messages from the tech lead, QA and the CEO (_"Who is Javier?"_). Seen: never. The unread counter explodes when you break the website. |

## 🎮 Game: Catch Javier

Javier pops up on the production servers ready to push. **You have 30 seconds to stop him.**

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/game/"><b>👉 Play now 👈</b></a>
</p>

- 😈 **JAVIER** (red, solid border): hit him before he pushes. Each push he gets through damages production.
- 🧪 **TEAM** (green, dashed border): **don't hit them**. They are writing tests. You lose points.
- 🔥 **Combos:** catch several in a row for extra points.
- ⏱️ It gets faster and faster. If production reaches **100% damage**, you lose: _500 Internal Server Error_.
- 🏆 Your record is saved in your browser. Ranks: ☕ Intern · 🐣 Junior · 🛡️ Senior · 🏆 Javier hunter.

Play with the mouse, by touch on mobile, or with the **numeric keypad** (7 8 9 = top row, 1 2 3 = bottom row).

## 🏅 Certificate: I survived Javier

Did you survive a Javier? Get your official certificate.

<p align="center">
  <a href="https://jbalaguersalas.github.io/Javier-delete/certificate/"><b>👉 Get your certificate 👈</b></a>
</p>

1. Type your name.
2. Choose what you survived: _The Last Push_, _a `--force` on a Friday_, _2,847 lines of `!important`_...
3. Download it as PNG, or share it. Perfect for LinkedIn.

It comes with a certificate number, the date, Javier's (very messy) signature, Shema's signature and an official **SURVIVOR** stamp. In English or Spanish.

> 🔒 The certificate is created **in your browser**. Your name is never sent anywhere.

**Bookmarklet:** create a bookmark with this URL and click it on any website:

```js
javascript:(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/jbalaguersalas/Javier-delete@main/javier.css';document.head.appendChild(l)})()
```

## 🎆 New Year's Resolutions 2027

Javier has made a commitment to the community. This year he will:

1. Push straight to `main`. Branches are for trees.
2. Never write a single test.
3. Use commit messages like `fix`, `fix2`, `final`, `final_final`.
4. Use `!important` as punctuation.
5. Deploy on Fridays. **Only** on Fridays.
6. Leave every function half done.
7. Resolve merge conflicts by deleting the other person's code.
8. Commit `node_modules`. All 2.3 GB of it.

## 🏆 Hall of Shame

Some of Javier's most legendary commits:

```text
a1b2c3d  fix
b2c3d4e  fix again
c3d4e5f  now it works (it doesn't)
d4e5f6a  removed the tests because they were failing
e5f6a7b  small fix                (the one from "The Last Push")
f6a7b8c  revert revert revert
0a1b2c3  final_final_v2_ok_THIS_ONE
```

## 🪦 The Last Push

> _"It's just a small CSS change."_ — Javier, 17:58, Friday, December 31st, 2027

**Official incident report · Severity: 💀💀💀💀💀**

It was New Year's Eve. The office was empty. Everyone was going home to eat the twelve grapes. Everyone except Javier.

| Time | What happened |
| --- | --- |
| **17:58** | Javier opens `styles.css`. "Just one line," he says. |
| **17:59** | He adds `* { position: absolute !important; }`. |
| **17:59** | `git commit -m "small fix"` |
| **18:00** | `git push --force origin main` |
| **18:00** | CI fails. Javier disables CI. |
| **18:01** | Every element on the website is now in the top-left corner. All at once. Stacked. |
| **18:03** | The "Buy" button is spinning. Nobody can click it. Sales: 0. |
| **18:05** | The logo is upside down, in Comic Sans, and 400 px wide. |
| **18:10** | The client calls. Javier answers: _"It works on my machine."_ |
| **18:15** | Javier tries to revert. He runs `git reset --hard HEAD~47`. |
| **18:16** | The last 47 commits, from 6 developers, disappear. |
| **18:20** | Javier switches off his laptop. "It's a cache problem." |
| **23:59** | The servers ring in the New Year with a `500 Internal Server Error`. |
| **00:00** | Javier, eating grapes, writes his first resolution: _"Push more often."_ |

### The diff

```diff
- .header { display: flex; justify-content: space-between; }
- .button { padding: 12px 20px; border-radius: 8px; }
- body    { font-family: system-ui, sans-serif; }
+ * { position: absolute !important; font-family: "Comic Sans MS" !important; }
+ .button { animation: spin 0.1s infinite; }
+ /* TODO: fix later */
```

`1 file changed, 2,847 insertions(+), 12,394 deletions(-)`

### Root cause

**Javier.**

### Lessons learned

- Never push on a Friday.
- Never push on a holiday.
- Never push on a Friday that is also a holiday.
- Never let Javier push. Ever.

> 🕯️ _In memory of the 47 commits that left us that night. You were tested, reviewed and approved. You deserved better._

## 🐛 Javier's Bugs

> _"That's not a bug. It's a feature."_ — Javier, every single time

Javier doesn't create bugs. He **breeds** them. Here is the official catalogue of species discovered in his code:

| ID | Bug | Severity | Status | Javier says |
| --- | --- | --- | --- | --- |
| **JAV-001** | The login accepts any password, as long as it's wrong | 💀💀💀💀💀 | Won't fix | "It's more inclusive." |
| **JAV-002** | The "Save" button deletes the document | 💀💀💀💀💀 | Feature | "It saves space." |
| **JAV-003** | The footer appears at the top of the page | 💀💀💀 | Open since 2019 | "It's a design choice." |
| **JAV-004** | The dark mode only works during the day | 💀💀 | Works as intended | "Night mode is premium." |
| **JAV-005** | Prices are shown in pesetas | 💀💀💀💀 | Investigating | "Retro is trending." |
| **JAV-006** | Every click opens 3 new tabs | 💀💀💀 | Closed (by Javier) | "More engagement." |
| **JAV-007** | The app only works on Javier's laptop | 💀💀💀💀💀 | Can't reproduce | "It works on my machine." |
| **JAV-008** | `console.log("aaaaaa")` in production, 40,000 times per second | 💀💀 | Ignored | "It's logging." |
| **JAV-009** | The date shows the year 1970 | 💀💀💀 | Duplicate | "Time is relative." |
| **JAV-010** | Fixing a bug creates two new ones | ♾️ | Infinite | "That's progress." |

### Bug lifecycle (Javier edition)

```mermaid
flowchart LR
    A[🐛 Bug reported] --> B["Can't reproduce"]
    B --> C[🐛 Bug reported again]
    C --> D["It's a cache problem"]
    D --> E["try/catch {}"]
    E --> F["'Fixed' (commented out)"]
    F --> G[git push --force]
    G --> H[🐛🐛 2 new bugs]
    H --> A
```

### Javier's debugging toolkit

```js
try {
  everything();
} catch (e) {
  // ignore
}
```

```css
.bug {
  display: none !important; /* fixed */
}
```

```js
if (bug) {
  bug = false; // solved
}
```

### Bug statistics

| Metric | Value |
| --- | --- |
| Bugs created per commit | 3.7 |
| Bugs fixed per commit | 0.2 |
| Bugs fixed that created new bugs | 100% |
| Average time to close a bug | Never |
| Bugs closed as "works for me" | 98% |
| Bugs that are actually features | According to Javier, all of them |

> 🐞 _Fun fact: entomologists have asked to study Javier's repositories. They have discovered 14 new species._

## 🧯 How to survive Javier

- ✅ Turn on **branch protection** for `main`.
- ✅ Require **pull request reviews** (from someone who isn't Javier).
- ✅ Block **force pushes**.
- ✅ Run CI and require it to pass before merging.
- ✅ Keep backups. Many backups.
- ✅ Hide the production keys. From Javier especially.

## 🫵 Do you have a Javier too?

Everyone has a Javier. Maybe you work with one. Maybe you **are** one. Share your story here.

### Wall of Javiers

| Story | Company size | Damage | Sent by |
| --- | --- | --- | --- |
| _"He fixed a typo in the README and the production database disappeared."_ | 12 people | 💀💀💀💀 | Anonymous |
| _"He told me 'trust me, I'm a senior'. He had been programming for 3 weeks."_ | 40 people | 💀💀💀 | Anonymous |
| _Your story here_ | | | [Add yours ↓](#how-to-add-your-story) |

### How to add your story

1. Fork this repo (unlike Javier, don't push to `main`).
2. Add a row to the **Wall of Javiers** table, in both `README.md` and `README.es.md` if you can.
3. Open a pull request. A human will review it (not Javier).

You can also report what your Javier broke with the [**🐛 Javier bug** form](https://github.com/jbalaguersalas/Javier-delete/issues/new/choose). Javier bot gives it a JAV-xxx number and answers with one of his excuses.

> 🙏 Change the names. The goal is to laugh, not to point at anyone. Except Javier.

## 🤝 Contributing

Other ways to help:

- New excuses for `javier excuse`
- New ways to break CSS in `javier.css`
- Legendary commits for the Hall of Shame

Rule: **never** push directly to `main`. We are not Javier.

### For developers

Plain HTML, CSS and JavaScript modules. No framework, no build step.

```text
demo/          The demo: index.html + demo.css + js/ (main, meltdown, phone, content)
index.html     Home page (home.css + home.js: the drag-and-drop bookmarklet)
shared/        theme.css (shared look) + utils.js (safe DOM, timers, safe storage)
certificate/   The certificate: index.html + certificate.css + certificate.js + validation.js
game/          The game: index.html + game.css + game.js (screen) + game-logic.js (rules, tested)
bin/javier     The command (Bash)
javier.css     The CSS that breaks any website
tests/         Tests (node:test): game rules, validation, helpers and the bash CLI
```

```bash
npm install      # dev tools only: ESLint and Prettier
npm run check    # lint + format + tests (the same as the CI)
npm run format   # fix the format
```

Every push and pull request runs the **CI**: ESLint, Prettier, tests, ShellCheck and `npm audit`. The jokes live in `demo/js/content.js`, so you can add new ones without touching the logic.

## 🔒 Security

Ironically, this project takes security seriously. Javier doesn't have access.

- **Content Security Policy** on every page: only code from this site, nothing inline, no `eval`, no external requests.
- **No XSS:** the page is built with `textContent` and `createElement`, never `innerHTML`. A lint rule (`no-unsanitized`) blocks it in the CI.
- **Validated input:** the certificate only accepts letters, numbers, spaces and `. ' -` (max. 40). Tested.
- **No data collected:** no cookies, no analytics, no server. Everything happens in your browser.
- **Safe GitHub Actions:** minimal permissions, actions pinned to a fixed version, and the bot never runs code from pull requests.
- **Dependabot** keeps the tools updated.

Found a vulnerability? Read [SECURITY.md](SECURITY.md) and report it privately.

## 📄 License

[MIT](LICENSE) © 2026 **Shema**. Do whatever you want, but if your project breaks, blame Javier.

---

<div align="center">

_Made with 💀 and `!important` in honour of Javier._

**© 2026 Shema** · [@jbalaguersalas](https://github.com/jbalaguersalas)

</div>
