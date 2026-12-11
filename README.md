<div align="center">

# 💀 The-last-Push-ByJavier

### _One `git push`. Zero survivors._

🌐 **English** | [Español](README.es.md)

**Javier's badges:**
![build](https://img.shields.io/badge/build-on%20fire-red)
![tests](https://img.shields.io/badge/tests-what%20tests%3F-orange)
![css](https://img.shields.io/badge/CSS-!important-ff00ff)
![deploys](https://img.shields.io/badge/deploys-fridays%20only-yellow)
![works on](https://img.shields.io/badge/works%20on-my%20machine-brightgreen)

**The real ones (Javier has no access):**
[![CI](https://github.com/jbalaguersalas/The-last-Push-ByJavier/actions/workflows/ci.yml/badge.svg)](https://github.com/jbalaguersalas/The-last-Push-ByJavier/actions/workflows/ci.yml)
![tests](https://img.shields.io/badge/tests-58%20passing-success)
![dependencies](https://img.shields.io/badge/runtime%20dependencies-0-success)
![license](https://img.shields.io/badge/license-MIT-blue)
[![javierized](https://img.shields.io/badge/javierized-0%25-22c55e)](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)

**[🏠 Website](https://jbalaguersalas.github.io/The-last-Push-ByJavier/)** · **[▶️ Demo](https://jbalaguersalas.github.io/The-last-Push-ByJavier/demo/)** · **[🎮 Game](https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/)** · **[🏅 Certificate](https://jbalaguersalas.github.io/The-last-Push-ByJavier/certificate/)** · **[📟 Javierómetro](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)** · **[🔥 The command](#-the-javier-command)** · **[🐛 Report a bug](https://github.com/jbalaguersalas/The-last-Push-ByJavier/issues/new/choose)** · **[❤️ Support](#-support-any-javier-in-the-world)**

</div>

<p align="center">
  <img src="assets/javier-push.gif" alt="A clean website before and after a Javier push" width="720">
</p>

> **⚠️ WARNING:** If you have a friend like Javier, change your passwords, protect your `main` branch and never, ever, give him write access.

## 💡 What is this?

**Javier** is a developer whose `git push` breaks any project. He isn't one specific person: every team has a Javier. The one who pushes to `main` on a Friday at 17:59, puts `!important` everywhere, says _"it works on my machine"_ and leaves the tests _"for later"_.

He doesn't write code. He writes **incidents**. This repository is a tribute to incomplete, incorrect code that can break any project, and a tool to make sure yours isn't one of them.

The project has two halves:

| | What | For whom |
| --- | --- | --- |
| 🛠 **The useful part** | The **[📟 Javierómetro](#-javierómetro-0-javierized--perfect)**: a free quality checker for any website, in one line. Like SonarQube, but simple: it tells you what is wrong (accessibility, CSS, security, basics) and how much. **0% = perfect.** Plus [`javier blame`](#-javier-blame-how-javier-are-you), which grades your git history. | Anyone with a website, a portfolio or a repo. |
| 😂 **The fun part** | A demo that breaks websites, a game, a certificate and the legend of Javier. | Anyone who has survived a Javier. |

**Why?** Every bug in this repo is something a real developer has done. Laughing at Javier is the easiest way to remember not to be him, and the Javierómetro turns that joke into a checklist you can actually use.

## 📑 Table of Contents

**Start here**
- [What is this?](#-what-is-this) · [Javierómetro: 0% javierized = perfect](#-javierómetro-0-javierized--perfect) · [Try it in 30 seconds](#-try-it-in-30-seconds)

**Play**
- [Demo: break a website](#-demo-break-a-website) · [The Last Push, live](#-the-last-push-live) · [Meanwhile, Javier...](#-meanwhile-javier)
- [Game: Catch Javier](#-game-catch-javier) · [Certificate: I survived Javier](#-certificate-i-survived-javier)

**The command**
- [The `javier` command](#-the-javier-command) · [`javier blame`: how Javier are you?](#-javier-blame-how-javier-are-you)

**The legend**
- [The Javier Effect](#-the-javier-effect) · [The Javier dictionary](#-the-javier-dictionary)
- [The Last Push](#-the-last-push) · [Hall of Shame](#-hall-of-shame) · [Javier's Bugs](#-javiers-bugs) · [New Year's Resolutions 2027](#-new-years-resolutions-2027)

**Community**
- [How to survive Javier](#-how-to-survive-javier) · [Do you have a Javier too?](#-do-you-have-a-javier-too) · [Contributing](#-contributing) · [❤️ Support any Javier in the world](#-support-any-javier-in-the-world)

**Under the hood**
- [How it's built](#-how-its-built) · [Accessibility](#-accessibility) · [Security](#-security) · [FAQ](#-faq) · [Roadmap](#-roadmap) · [Credits](#-credits) · [License](#-license)

---

## 📟 Javierómetro: 0% javierized = perfect

Like SonarQube, but simple and **upside down**: paste one line, and it lists what is wrong with your page and how bad it is. The lower, the better. **0% javierized means Javier never touched your website.** Put it on your portfolio and prove it.

<p align="center">
  <a href="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/"><b>👉 Try the Javierómetro 👈</b></a>
</p>

**1. Widget for your website or portfolio.** Paste one line before `</body>`:

```html
<script type="module" src="https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/widget.js"></script>
```

A small badge appears in the corner: **💀 0% javierized**. Click it to see what Javier did, with his excuses. Options: `data-position="bottom-left"` and `data-lang="es"`.

**2. Badge for your README.** Run `javier blame` in your repo and copy the line it prints at the end, or make one on the [Javierómetro page](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/#badge-title):

[![javierized](https://img.shields.io/badge/javierized-0%25-22c55e)](https://jbalaguersalas.github.io/The-last-Push-ByJavier/meter/)

What it checks, and how Javier explains each one:

| Check | Javier says |
| --- | --- |
| Images without `alt` | _"Blind users can imagine them."_ |
| Buttons or links with no name | _"The icon is self-explanatory."_ |
| Form fields without a label | _"The placeholder is enough."_ |
| No `<h1>`, or several | _"Everything is important, so everything is h1."_ |
| Headings that skip levels | _"h4 looked nicer."_ |
| No `lang`, `<title>` or mobile viewport | _"The page speaks every language."_ |
| `!important` in your CSS | _"It's punctuation."_ |
| Inline styles | _"Closer to the element, faster."_ |
| Comic Sans | _"It's the most readable font."_ |
| `target="_blank"` without `noopener` | _"Security is for seniors."_ |
| Insecure `http://` resources | _"The S in HTTPS is optional."_ |
| Errors in the console | _"Red is a nice colour."_ |

| Grade | Score | Verdict |
| --- | --- | --- |
| 🟢 **A+** | 0% | Javier never touched this. |
| 🟢 **A** | 1-10% | Almost spotless. Keep Javier away. |
| 🟡 **B** | 11-25% | Javier walked past. |
| 🟠 **C** | 26-45% | Javier has commit rights. |
| 🔴 **D** | 46-70% | Javier is the tech lead. |
| 🔴 **F** | 71-100% | 100% Javier. Hide the production keys. |

> 🔒 It only **reads** the page, in the visitor's browser: nothing is sent anywhere, no cookies, and it never changes your styles (it lives in its own Shadow DOM). It's a fun score, not an official audit. And yes, we eat our own dog food: every page of this project scores **0%**, except the demo, which is broken on purpose.


---

## ⏱ Try it in 30 seconds

Three ways to become Javier, from easiest to most dangerous:

| | How | Time |
| --- | --- | --- |
| 🌐 | Open the **[website](https://jbalaguersalas.github.io/The-last-Push-ByJavier/)** and press **Break a website**. | 5 s |
| 🔖 | On the website, drag the **🔥 Javierize** button to your bookmarks bar. Open any page and click it. | 15 s |
| 💻 | Clone the repo and run `bin/javier push`, or `bin/javier blame` inside one of your projects. | 30 s |

Nothing here breaks anything real: the website changes only **your** screen, and the command only simulates, copies or reads.

---

# 🎮 Play

## 🎨 Demo: break a website

All the magic lives in [`javier.css`](javier.css). Add it to **any** web page and it will look exactly like Javier just pushed to it:

- 🔤 Every font becomes **Comic Sans**
- 🌈 Psychedelic striped background
- 🔄 Headings spin forever, and the whole page is tilted
- 🏃 Buttons and links run away
- 🖼 Images inverted and shaking
- 📢 A permanent banner: _"git push --force by Javier · it works on my machine"_

In the **[live demo](https://jbalaguersalas.github.io/The-last-Push-ByJavier/demo/)**, choose your level of destruction:

| Button | What happens |
| --- | --- |
| `git push` | The classic: Comic Sans, stripes, spinning headings. **37 bugs.** |
| `git push --force` | Cards fly away, text blurs and the "Buy" button escapes. **412 bugs.** |
| `☢️ The Last Push` | Total colour meltdown. **Bugs: ∞.** See below. |
| `git revert` | Undoes everything... when it works. Sometimes it fails: _"Javier pushed on top"_. |
| `🔇 Sound` | Optional sound effects. **Off by default.** |

**Use it on any website** (only your screen changes, reload to fix it):

- **Bookmarklet:** drag the 🔥 **Javierize** button from the [website](https://jbalaguersalas.github.io/The-last-Push-ByJavier/#bookmarklet-title) to your bookmarks bar. Or create a bookmark with this URL:

  ```js
  javascript:(()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/jbalaguersalas/The-last-Push-ByJavier@main/javier.css';document.head.appendChild(l)})()
  ```

- **In your own page:**

  ```html
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/jbalaguersalas/The-last-Push-ByJavier@main/javier.css">
  ```

> Some sites (GitHub, Google, banks) block outside CSS with their own security policy, so nothing happens there.

## ☢ The Last Push, live

<p align="center">
  <img src="assets/javier-meltdown.gif" alt="The Last Push: the website melts into colours, error popups and a blue screen" width="720">
</p>

What happens, in 7 seconds:

- 🌈 **Colours go crazy:** the whole page spins through every hue, with a rainbow layer that inverts everything it touches.
- 📺 **TV glitch:** scanlines and inverted bands jumping across the screen.
- 🪟 **Error popups everywhere:** _"Segmentation fault"_, _"Merge conflict in: EVERYTHING"_, _"Are you sure you want to delete production? Javier: yes"_.
- 🔤 **The text rots** letter by letter, and words turn into `JAVIER`.
- 🖥 **A console floods** with `FATAL git reset --hard HEAD~47`.
- 💀 **Rain of skulls, bugs and fire.** The cursor becomes a 🐛.
- 🚨 **With sound on:** alarm, Windows-style error dings, glitches and a final crash.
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

## 🕹 Game: Catch Javier

Javier pops up on the production servers ready to push. **You have 30 seconds to stop him.**

<p align="center">
  <a href="https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/"><b>👉 Play now 👈</b></a>
</p>

- 😈 **JAVIER** (red, solid border): hit him before he pushes. Each push he gets through damages production.
- 🧪 **TEAM** (green, dashed border): **don't hit them**. They are writing tests. You lose points.
- 🔥 **Combos:** catch several in a row for extra points. With sound on, every combo step sounds higher.
- 🧨 **The page breaks:** every teammate you hit breaks it a level (fonts, tilts, psychedelic colours, a flipped nav and a banner at level 5). Catching Javier **repairs** it one level. Full chaos is level 5: Comic Sans everywhere, psychedelic colours, the nav upside down and a banner. The board and the buttons always stay usable.
- ⏱ It gets faster and faster, and the last 5 seconds tick. If production reaches **100% damage**, you lose: _500 Internal Server Error_.
- 🏆 Your record is saved in your browser. Ranks: ☕ Intern · 🐣 Junior · 🛡 Senior · 🏆 Javier hunter.

Play with the mouse, by touch on mobile, or with the **numeric keypad** (7 8 9 = top row, 1 2 3 = bottom row).

### 💀 Fatality

If production reaches **100% damage**, Javier wins — and the page does not go quietly. After a photosensitivity warning, **20 seconds of pure chaos** begin:

- 🌈 Rapid colour flashing that makes the screen pulse
- 💻 Error popups flooding: _"JAVIER_PUSHED_TO_MAIN · 500 Internal Server Error"_, _"git reset --hard HEAD~47 · 47 commits deleted"_...
- 💀 A countdown banner: _"JAVIER WAS HERE · 20s"_

After 20 seconds, the page restores and shows the final score. Can you keep playing under those conditions? No. That's the point.

> ⚠️ **Photosensitivity:** a warning is always shown before the fatality starts. Turn on "reduce motion" in your system to get a calmer version.

### 📣 Challenge a friend

When the game ends, press **Challenge a friend**. It shares (or copies) a message with your score and a challenge link:

> 🎮 I stopped 46 of Javier's pushes and scored 890 points (combo x46). Can you beat me? https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/?beat=890

Whoever opens it sees _"🎯 A friend scored 890 points. Beat them!"_, and at the end: **challenge beaten**, **tie** or **not this time**.

### 🏅 Certificate unlock

Score **500 or more points** to unlock the [official Javier survivor certificate](https://jbalaguersalas.github.io/The-last-Push-ByJavier/certificate/). The game tells you when you've made it.

## 🏅 Certificate: I survived Javier

Did you survive a Javier? Get your official certificate. **You need 500 or more points in [Catch Javier](https://jbalaguersalas.github.io/The-last-Push-ByJavier/game/)** first — the game tells you when you've unlocked it and takes you straight there.

<p align="center">
  <a href="https://jbalaguersalas.github.io/The-last-Push-ByJavier/certificate/"><b>👉 Get your certificate 👈</b></a>
</p>

1. Score 500+ in Catch Javier.
2. Type your name.
3. Choose what you survived: _The Last Push_, _a `--force` on a Friday_, _2,847 lines of `!important`_...
4. Download it as PNG, or share it. Perfect for LinkedIn.

It comes with a certificate number, the date, Javier's (very messy) signature, Shema's signature and an official **SURVIVOR** stamp. In English or Spanish.

> 🔒 The certificate is created **in your browser**. Your name is never sent anywhere.

---

# 💻 The command

## 🔥 The `javier` command

```bash
git clone https://github.com/jbalaguersalas/The-last-Push-ByJavier.git
cd The-last-Push-ByJavier
chmod +x bin/javier
export PATH="$PATH:$(pwd)/bin"   # optional: summon Javier from anywhere
```

Needs Bash (Linux, macOS, or Git Bash on Windows) and Git.

```bash
javier push                  # Simulate a Javier push
javier css page.html         # Create a "javierized" copy of any web page
javier excuse                # Get a random excuse
javier resolution            # Javier's New Year's resolutions
javier bugs                  # Random bug from the official catalogue
javier last-push [--calm]    # Relive "The Last Push", ending in a colour meltdown
javier blame [author]        # Analyse YOUR real git history: what's your "Javier level"?
javier help                  # Help
```

<p align="center">
  <img src="assets/javier-terminal.gif" alt="Terminal running javier push and javier last-push" width="720">
</p>

> 🛡 `javier` is **harmless**: `push` and `last-push` are simulations, `css` writes a **new copy** (`page.javier.html`) and never overwrites anything, and `blame` only **reads** git. Javier would never be this careful.

Options: `--calm` skips the colour meltdown, and `NO_COLOR=1` turns off all colours.

## 🕵 `javier blame`: how Javier are you?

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

---

# 📜 The legend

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

## 📖 The Javier dictionary

What Javier says, and what it really means:

| Javier says | It really means |
| --- | --- |
| _"It's a small fix."_ | 2,847 files changed. |
| _"It works on my machine."_ | It doesn't work. Anywhere else. |
| _"I'll add the tests later."_ | There will never be tests. |
| _"It's a cache problem."_ | It's any problem. |
| _"Quick hotfix."_ | A new incident. |
| _"final"_ (commit) | It's not final. See `final_final`. |
| _"Who touched my code?"_ | He did. Last Friday. |
| _"LGTM 👍"_ | He didn't read it. |
| _"It's not a bug, it's a feature."_ | It's a bug. |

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

<details>
<summary><b>🧰 Javier's debugging toolkit</b> and <b>📊 bug statistics</b></summary>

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

| Metric | Value |
| --- | --- |
| Bugs created per commit | 3.7 |
| Bugs fixed per commit | 0.2 |
| Bugs fixed that created new bugs | 100% |
| Average time to close a bug | Never |
| Bugs closed as "works for me" | 98% |
| Bugs that are actually features | According to Javier, all of them |

</details>

> 🐞 _Fun fact: entomologists have asked to study Javier's repositories. They have discovered 14 new species._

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

---

# 🤝 Community

## 🧯 How to survive Javier

- ✅ Turn on **branch protection** for `main`.
- ✅ Require **pull request reviews** (from someone who isn't Javier).
- ✅ Block **force pushes**.
- ✅ Run CI and require it to pass before merging.
- ✅ Keep backups. Many backups.
- ✅ Hide the production keys. From Javier especially.

## 🫵 Do you have a Javier too?

Everyone has a Javier. Maybe you work with one. Maybe you **are** one (`javier blame` will tell you). Share your story here.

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

You can also report what your Javier broke with the [**🐛 Javier bug** form](https://github.com/jbalaguersalas/The-last-Push-ByJavier/issues/new/choose). Javier bot gives it a JAV-xxx number and answers with one of his excuses.

> 🙏 Change the names. The goal is to laugh, not to point at anyone. Except Javier.

## 🛠 Contributing

Ideas welcome:

- New excuses for `javier excuse` and new jokes in [`demo/js/content.js`](demo/js/content.js) (all the demo's jokes live there, apart from the logic).
- New ways to break CSS in [`javier.css`](javier.css).
- Legendary commits for the Hall of Shame, and words for the Javier dictionary.

```bash
npm install      # dev tools only: ESLint and Prettier
npm run check    # lint + format + tests (the same as the CI)
npm run format   # fix the format
```

Rule: **never** push directly to `main`. We are not Javier.

## 💖 Support any Javier in the world

Somewhere, right now, a Javier is pushing to `main` on a Friday. You can't stop him, but you can help. Every donation keeps this project alive and **free for everyone**: hosting, new jokes, new games.

| | Donation | What it pays for |
| --- | --- | --- |
| ☕ | **A coffee for a Javier** · 3 € | Fuel for the next Friday deploy. |
| 🧪 | **Buy Javier a test** · 10 € | He won't write it, but it's the thought that counts. |
| 🛡 | **Protect a main branch** · 25 € | Keeps the project alive: hosting, domain, new jokes. |

<p align="center">
  <a href="https://ko-fi.com/Shema0"><img src="https://img.shields.io/badge/☕_Support_on-Ko--fi-ff5e5b?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Support on Ko-fi"></a>
</p>

<p align="center">
  Can't donate? A ⭐ on this repo and sharing it with your own Javier helps just as much.
</p>

> Donations are voluntary and don't unlock anything: everything here is and will stay free.

---

# 🔧 Under the hood

## 🧱 How it's built

Plain HTML, CSS and JavaScript modules. **No framework, no build step, no runtime dependencies.** It's served as-is by GitHub Pages.

```mermaid
flowchart LR
    subgraph Pages["🌐 GitHub Pages"]
        H[🏠 Home]
        D[💀 Demo]
        G[🕹 Game]
        C[🏅 Certificate]
    end
    S[shared/<br/>theme.css · utils.js · sound.js]
    J[javier.css]
    S --> H & D & G & C
    J --> D
    J -. bookmarklet .-> W[Any website]
    B[bin/javier] -. reads .-> R[(Your git repo)]
```

```text
index.html     Home page (home.css + home.js: the drag-and-drop bookmarklet)
demo/          The demo: index.html + demo.css + js/ (main, meltdown, phone, content)
game/          The game: game.js (screen) + game-logic.js (rules, tested)
certificate/   The certificate: certificate.js + validation.js (tested)
shared/        theme.css (shared look) + utils.js (safe DOM, timers, storage) + sound.js (sounds) + support.js (donations)
javier.css     The CSS that breaks any website
bin/javier     The command (Bash)
meter/         The Javierómetro: rules.js (score, tested) + scan.js (reads a page) + widget.js (the badge)
tests/         58 tests (node:test): game, challenges, Javierómetro, validation, helpers, sounds, donations and the bash CLI
```

**Quality checks** on every push and pull request (CI): ESLint (with a rule that blocks unsafe HTML), Prettier, the 58 tests, ShellCheck for the Bash script and `npm audit`. Dependabot keeps the tools updated.

**Sound** is synthesised live with the Web Audio API: no audio files are downloaded.

## ♿ Accessibility

Javier breaks things on purpose. The rest of the project tries hard not to.

- **Keyboard:** everything works without a mouse. The warning dialog keeps the focus inside and gives it back when it closes. The phone's tabs work with the arrow keys, Home/End and Escape.
- **Screen readers:** icon-only buttons have names, results and errors are announced, and the game announces where Javier appears.
- **Colour blindness:** in the game, Javier and teammates differ by **face, label and border style**, not only by colour.
- **Motion:** if your system has "reduce motion" on, the effects are calmer. The Last Push always asks before starting, and `javier last-push --calm` skips the terminal meltdown.
- **Sound:** off by default, and the choice is remembered.
- **Mobile:** every page fits small screens without sideways scrolling.

## 🔒 Security

Ironically, this project takes security seriously. Javier doesn't have access.

- **Content Security Policy** on every page: only code from this site, nothing inline, no `eval`, no external requests.
- **No XSS:** pages are built with `textContent` and `createElement`, never `innerHTML`. A lint rule (`no-unsanitized`) blocks it in the CI.
- **Validated input:** the certificate name, the game record and the `?beat=` challenge link only accept safe values. Tested.
- **No data collected:** no cookies, no analytics, no server. Only two small values stay in your browser (the photosensitivity warning and your game record).
- **Safe command:** `javier blame` removes control characters from commit messages, so a malicious repo can't inject codes into your terminal.
- **Safe GitHub Actions:** minimal permissions, actions pinned to a fixed version, and the bot never runs code from pull requests.

Found a vulnerability? Read [SECURITY.md](SECURITY.md) and report it privately.

## ❓ FAQ

<details>
<summary><b>Does this break real websites?</b></summary>

No. The demo and the bookmarklet only change **your** screen, in your browser. Reload and everything is back. The command never overwrites files: `javier css` writes a new copy.
</details>

<details>
<summary><b>Why does the bookmarklet do nothing on some sites?</b></summary>

Sites like GitHub, Google or banks have a security policy (CSP) that blocks CSS from other domains. That's a good thing. Try it on a smaller site or on your own projects.
</details>

<details>
<summary><b>Does <code>javier blame</code> upload my git history anywhere?</b></summary>

No. It runs `git log` on your machine, counts things and prints the result. Nothing leaves your computer, and nothing is changed.
</details>

<details>
<summary><b>I'm photosensitive. Is it safe?</b></summary>

The Last Push has intense colours and fast motion, so the demo always warns you before starting it. Turn on "reduce motion" in your system for calmer effects, or simply skip that button: the other levels are much softer.
</details>

<details>
<summary><b>Why is the sound off?</b></summary>

Nobody likes a website that shouts at them. Turn it on with the 🔇 button in the demo or the game; your choice is remembered.
</details>

<details>
<summary><b>Is Javier real?</b></summary>

Any resemblance to real developers is purely coincidental. And entirely Javier's fault.
</details>

## 🧭 Roadmap

- [x] Demo with three levels of destruction and The Last Push
- [x] Javier's phone, the game, the certificate and `javier blame`
- [x] Optional sounds and game challenges
- [x] Javierómetro for any website, README badge and the support section
- [ ] Full bookmarklet that also brings The Last Push to any website
- [ ] Versioned `javier.css` with integrity check (SRI) for people who link it
- [ ] "Are you a Javier?" quiz
- [ ] `npx the-last-push-byjavier`, so the command works without cloning
- [ ] Chrome extension and a VS Code theme ("Javier Dark")

Want one of these? Open an issue, or better, a pull request.

## 🙌 Credits

- **Idea, direction and humour:** Shema.
- **Inspiration:** every Javier who ever pushed on a Friday.
- **Code reviews:** two independent AI reviews (Gemini and Claude) checked every file; their findings were verified and fixed, with tests.

## 📄 License

[MIT](LICENSE) © 2026 **Shema**. Do whatever you want, but if your project breaks, blame Javier.

---

<div align="center">

_Made with 💀 and `!important` in honour of Javier._

**© 2026 Shema** · [@jbalaguersalas](https://github.com/jbalaguersalas)

</div>
