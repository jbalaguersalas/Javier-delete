// All the jokes live here, separated from the logic.
// Todos los chistes viven aquí, separados de la lógica.

export const POPUPS = [
  "javier.css has stopped responding.\njavier.css ha dejado de responder.",
  "Segmentation fault (core dumped)",
  "undefined is not a function",
  "!important !important !important",
  "Are you sure you want to delete production?\n¿Seguro que quieres borrar producción?\nJavier: yes",
  "Merge conflict in: EVERYTHING",
  "node_modules is now 2.3 GB",
  "CSS has left the chat.\nEl CSS ha abandonado el chat.",
  "It works on my machine.\nEn mi máquina funciona.",
  "Error 418: I'm a teapot (and Javier)",
  "Your tests have been deleted.\nTus tests han sido borrados.",
  "Friday 17:59 detected.\nViernes 17:59 detectado. Deploying…",
];

export const CONSOLE_LINES = [
  "Uncaught TypeError: Cannot read properties of javier",
  "WARN  flexbox replaced with <table>",
  "ERROR 47 commits not found",
  "Uncaught RangeError: Maximum !important exceeded",
  "WARN  font-family: Comic Sans MS everywhere",
  "ERROR CI disabled by javier",
  "FATAL git reset --hard HEAD~47",
  "WARN  z-index: 999999999999",
  "ERROR 500 Internal Server Error",
  "ERROR color: hsl(NaN, javier%, 💀)",
];

export const GLITCH_CHARS = ["█", "▓", "▒", "░", "#", "@", "$", "%", "&", "!", "¿", "?", "☠", "Ж", "∑", "¥"];

export const POPUP_COLORS = ["#ff00ff", "#00ffff", "#ffff00", "#ff3b30", "#00ff00", "#ff8800"];

export const RAIN = ["💀", "🐛", "🔥", "☠️", "🪲", "💥", "🦠", "!important"];

export const STORY = [
  { at: 1500, text: "CI disabled. / CI desactivada." },
  { at: 3500, text: "git reset --hard HEAD~47" },
  { at: 5500, text: "47 commits lost. / 47 commits perdidos." },
];

// ----- Javier's phone / El móvil de Javier -----

export const STATUS = {
  calm: [
    "⚽ Watching the match / Viendo el partido",
    "🐦 Scrolling 𝕏 / Haciendo scroll en 𝕏",
    '🎮 "Compiling" (FIFA) / "Compilando" (FIFA)',
    "☕ 4th coffee break / 4º descanso para café",
    "📱 Replying to a meme / Respondiendo a un meme",
    "🔕 Slack on mute / Slack silenciado",
  ],
  disaster: [
    "⚽ GOOOOL! (production is on fire) / ¡GOOOOL! (producción arde)",
    '🐦 Tweeting "just shipped 🚀" / Tuiteando "recién desplegado 🚀"',
    "🔕 47 unread messages. Ignoring. / 47 sin leer. Ignorando.",
    "📱 Still on 𝕏. Hasn't noticed. / Sigue en 𝕏. No se ha enterado.",
  ],
};

const JAVIER = { who: "Javier 🚀", at: "@javier_dev" };

export const TWEETS = {
  calm: [
    {
      ...JAVIER,
      likes: 3,
      text: "Just shipped a small CSS fix 😎 Friday deploys hit different. / Recién subido un pequeño fix de CSS 😎",
    },
    {
      ...JAVIER,
      likes: 1,
      text: "Tests are for people who don't trust their code. / Los tests son para quien no confía en su código.",
    },
    {
      ...JAVIER,
      likes: 0,
      text: "Hot take: !important is a design pattern. / Opinión: !important es un patrón de diseño.",
    },
    {
      ...JAVIER,
      likes: 2,
      text: "My team keeps calling me. Must be to congratulate me. / Mi equipo no para de llamarme. Será para felicitarme.",
    },
    {
      who: "Senior Dev",
      at: "@senior_dev",
      likes: 4821,
      text: "Who pushed to main on a Friday? / ¿Quién ha hecho push a main un viernes?",
    },
    {
      who: "CSS Facts",
      at: "@cssfacts",
      likes: 12043,
      text: "Reminder: Comic Sans is not a fallback font. / Recordatorio: Comic Sans no es una fuente de respaldo.",
    },
  ],
  disaster: [
    {
      ...JAVIER,
      likes: 0,
      text: "Why is everyone saying the website is down? Works on my machine 🤷 / ¿Por qué dice todo el mundo que la web está caída? En mi máquina funciona 🤷",
    },
    {
      who: "Clean Project™",
      at: "@cleanproject",
      likes: 9999,
      text: "We are aware of the issue. A developer has been located. / Somos conscientes del problema. Hemos localizado a un desarrollador.",
    },
  ],
};

export const SLACK = [
  { who: "Laura (Tech Lead)", text: "Javier, did you push to main? / Javier, ¿has hecho push a main?" },
  { who: "Carlos (QA)", text: "Why is everything in Comic Sans? / ¿Por qué está todo en Comic Sans?" },
  {
    who: "Ana (Product)",
    text: 'The "Buy" button is running away from the clients. / El botón "Comprar" huye de los clientes.',
  },
  { who: "Laura (Tech Lead)", text: "JAVIER. CALL ME. NOW. / JAVIER. LLÁMAME. YA." },
  { who: "CEO", text: "Who is Javier? / ¿Quién es Javier?" },
];

export const MATCH_EVENTS = [
  { minute: 12, goal: true, text: "⚽ 12' GOAL! Javier FC 1-0 / ¡GOL!" },
  {
    minute: 27,
    goal: false,
    text: "🟨 27' Yellow card for the referee (according to Javier) / Amarilla al árbitro (según Javier)",
  },
  { minute: 44, goal: true, text: "⚽ 44' GOAL! Javier FC 2-0" },
  { minute: 61, goal: false, text: "🟥 61' Red card: Production Server / Roja: Servidor de Producción" },
  { minute: 89, goal: true, text: '⚽ 89\' GOAL! Javier FC 3-0. Javier: "best Friday ever" / "el mejor viernes"' },
];
