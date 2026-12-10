// "Meanwhile, Javier...": status line + his phone (𝕏, football, Slack).
// "Mientras tanto, Javier...": línea de estado + su móvil (𝕏, fútbol, Slack).
import { MATCH_EVENTS, SLACK, STATUS, TWEETS } from "./content.js";
import { $, el, formatNumber, pick, rand } from "./utils.js";

const TICK_MS = 3000;

const ui = {
  status: $("#jv-now"),
  phone: $("#jv-phone"),
  screen: $("#jv-screen"),
  spy: $("#jv-spy"),
  unread: $("#jv-unread"),
  clock: $("#jv-clock"),
  tabs: document.querySelectorAll("#jv-phone [role=tab]"),
};

const state = { tab: "x", minute: 0, events: [], unread: 47, feedOffset: 0 };

const card = (className, ...children) => el("div", { class: className }, ...children);
const muted = (text) => el("span", { class: "jv-muted" }, text);

function tweetCard(tweet, isNew) {
  return card(
    isNew ? "jv-card new" : "jv-card",
    el("span", { class: "jv-who" }, el("b", {}, tweet.who), ` ${tweet.at}`),
    el("br"),
    tweet.text,
    el(
      "span",
      { class: "jv-meta" },
      `♡ ${formatNumber(tweet.likes)} · 🔁 ${formatNumber(Math.floor(tweet.likes / 3))}`,
    ),
  );
}

function feedView(disaster) {
  const feed = disaster ? [...TWEETS.disaster, ...TWEETS.calm] : TWEETS.calm;
  const start = state.feedOffset % feed.length;
  return [...feed.slice(start), ...feed.slice(0, start)].slice(0, 5).map((tweet, i) => tweetCard(tweet, i === 0));
}

function footballView() {
  const goals = state.events.filter((event) => event.goal).length;
  const scoreboard = el(
    "div",
    { class: "jv-score" },
    el("span", { class: "jv-live" }, `● LIVE / EN DIRECTO · ${state.minute}'`),
    el("span", { class: "jv-goals" }, `${goals} - 0`),
    el("span", { class: "jv-teams" }, el("span", {}, "Javier FC"), el("span", {}, "Deadline United")),
  );
  const events = state.events.toReversed().map((event) => card("jv-card", event.text));
  return [
    scoreboard,
    ...(events.length
      ? events
      : [muted("Kick-off. Javier stops working. / Empieza el partido. Javier deja de trabajar.")]),
  ];
}

function slackView() {
  return [
    muted("🔕 Notifications muted until Monday / Notificaciones silenciadas hasta el lunes"),
    ...SLACK.map((msg) => card("jv-card", el("span", { class: "jv-who" }, el("b", {}, msg.who)), el("br"), msg.text)),
    muted("Seen: never / Visto: nunca"),
  ];
}

const VIEWS = { x: feedView, football: footballView, slack: slackView };

function render(disaster) {
  ui.phone.dataset.tab = state.tab;
  ui.tabs.forEach((tab) => tab.setAttribute("aria-selected", String(tab.dataset.tab === state.tab)));
  ui.unread.textContent = state.unread > 999 ? "999+" : String(state.unread);
  ui.screen.replaceChildren(...VIEWS[state.tab](disaster));
}

function advanceMatch() {
  state.minute = Math.min(90, state.minute + rand(2, 6));
  const next = MATCH_EVENTS[state.events.length];
  if (next && state.minute >= next.minute) state.events.push(next);
  if (state.minute === 90 && Math.random() < 0.3) Object.assign(state, { minute: 0, events: [] });
}

/** @param {() => boolean} isDisaster */
export function initPhone(isDisaster) {
  function tick() {
    const disaster = isDisaster();
    ui.status.textContent = `👀 Javier now / ahora: ${pick(disaster ? STATUS.disaster : STATUS.calm)}`;
    advanceMatch();
    state.unread += disaster ? rand(5, 40) : rand(0, 2);
    state.feedOffset += 1;
    ui.clock.textContent = new Date().toTimeString().slice(0, 5);
    if (!ui.phone.hidden) render(disaster);
  }

  function toggle(open = ui.phone.hidden) {
    ui.phone.hidden = !open;
    ui.spy.setAttribute("aria-expanded", String(open));
    if (open) render(isDisaster());
  }

  ui.spy.addEventListener("click", () => toggle());
  $("#jv-phone-close").addEventListener("click", () => toggle(false));
  ui.tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      state.tab = tab.dataset.tab;
      render(isDisaster());
    }),
  );

  tick();
  setInterval(tick, TICK_MS);
  return { refresh: tick };
}
