import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import {
  CAUGHT_FACE,
  JAVIER_FACES,
  nextFace,
  GAME_SECONDS,
  MAX_DAMAGE,
  MAX_GLITCH,
  CERTIFICATE_POINTS,
  earnsCertificate,
  catchJavier,
  challengeResult,
  createGame,
  glitchLevel,
  hitResult,
  hitTeammate,
  holeForKey,
  javierEscaped,
  missHit,
  nextCharacter,
  parseChallenge,
  parseRecord,
  rank,
  shareText,
  showTime,
  tick,
} from "../game/game-logic.js";

const repeat = (fn, times, game = createGame()) => Array.from({ length: times }).reduce((g) => fn(g), game);

test("catching Javier adds points and builds a combo / pillar a Javier suma puntos y combo", () => {
  const game = repeat(catchJavier, 3);
  assert.equal(game.caught, 3);
  assert.equal(game.combo, 3);
  assert.equal(game.score, 10 + 12 + 14);
});

test("an escape breaks the combo and damages production / una fuga rompe el combo y daña producción", () => {
  const game = javierEscaped(repeat(catchJavier, 2));
  assert.equal(game.combo, 0);
  assert.equal(game.bestCombo, 2);
  assert.equal(game.damage, 12);
});

test("hitting a teammate costs points but never below zero / golpear a un compañero resta, sin bajar de cero", () => {
  assert.equal(hitTeammate(createGame()).score, 0);
  assert.equal(hitTeammate(repeat(catchJavier, 2)).score, 22 - 15);
});

test("production goes down at 100% damage / producción cae al 100 % de daño", () => {
  const game = repeat(javierEscaped, 9);
  assert.equal(game.damage, MAX_DAMAGE);
  assert.equal(game.over, true);
  assert.equal(rank(game), "down");
  assert.deepEqual(catchJavier(game), game, "no moves after game over / sin jugadas tras el final");
});

test("the game ends when time runs out / el juego acaba cuando se agota el tiempo", () => {
  const game = repeat(tick, GAME_SECONDS);
  assert.equal(game.timeLeft, 0);
  assert.equal(game.over, true);
});

test("Javier gets faster over time / Javier se vuelve más rápido", () => {
  assert.ok(showTime(GAME_SECONDS) > showTime(10));
  assert.equal(showTime(0), 650);
});

test("characters and ranks / personajes y rangos", () => {
  assert.equal(nextCharacter(0.1), "teammate");
  assert.equal(nextCharacter(0.9), "javier");
  assert.equal(rank({ ...createGame(), score: 300 }), "legend");
  assert.equal(rank({ ...createGame(), score: 10 }), "intern");
});

test("a double click on a caught Javier does nothing / un doble clic sobre un Javier pillado no hace nada", () => {
  assert.equal(hitResult("javier"), "catch");
  assert.equal(hitResult("teammate"), "penalty");
  assert.equal(hitResult("caught"), "ignore");
  assert.equal(hitResult(null), "miss");
});

test("keys follow the numeric keypad layout / las teclas siguen el teclado numérico", () => {
  assert.equal(holeForKey("7"), 0);
  assert.equal(holeForKey("5"), 4);
  assert.equal(holeForKey("3"), 8);
  for (const key of ["0", "a", "toString", "__proto__", ""]) assert.equal(holeForKey(key), null, key);
});

test("the combo bonus stops growing / el bonus del combo deja de crecer", () => {
  const sixth = repeat(catchJavier, 6);
  const seventh = catchJavier(sixth);
  assert.equal(seventh.score - sixth.score, 20);
  assert.equal(catchJavier(seventh).score - seventh.score, 20);
});

test("hitting teammates can bring production down / golpear compañeros puede tumbar producción", () => {
  const game = repeat(hitTeammate, 13);
  assert.equal(game.damage, MAX_DAMAGE);
  assert.equal(game.over, true);
  assert.equal(rank({ ...game, score: 999 }), "down", "down beats a high score / caída gana a una nota alta");
});

test("no moves after the game is over / sin jugadas tras el final", () => {
  const over = repeat(tick, GAME_SECONDS);
  for (const move of [catchJavier, hitTeammate, javierEscaped, tick]) assert.deepEqual(move(over), over);
});

test("rank boundaries / límites de los rangos", () => {
  const withScore = (score) => rank({ ...createGame(), score });
  assert.deepEqual([59, 60, 149, 150, 249, 250].map(withScore), [
    "intern",
    "junior",
    "junior",
    "senior",
    "senior",
    "legend",
  ]);
});

test("hitting a test breaks the page two levels / golpear un test rompe la página dos niveles", () => {
  assert.equal(glitchLevel(createGame()), 0);
  assert.equal(glitchLevel(hitTeammate(createGame())), 2);
});

test("an escape breaks the page one level / una fuga rompe la página un nivel", () => {
  assert.equal(glitchLevel(javierEscaped(createGame())), 1);
});

test("three and six catches repair the page / tres y seis capturas reparan la página", () => {
  assert.equal(glitchLevel(repeat(catchJavier, 3, { ...createGame(), glitch: 4 })), 3);
  assert.equal(glitchLevel(repeat(catchJavier, 6, { ...createGame(), glitch: 4 })), 2);
});

test("a mistake breaks the catch streak / un fallo corta la racha", () => {
  const game = hitTeammate(repeat(catchJavier, 2, { ...createGame(), glitch: 4 }));
  assert.equal(game.combo, 0);
  assert.equal(glitchLevel(repeat(catchJavier, 1, game)), 6);
});

test("the page stays between zero and MAX_GLITCH / la página queda entre cero y MAX_GLITCH", () => {
  assert.equal(glitchLevel(repeat(hitTeammate, 10)), MAX_GLITCH);
  assert.equal(glitchLevel(repeat(catchJavier, 9)), 0);
});

test("finished games cannot change page damage / las partidas acabadas no cambian el daño", () => {
  const over = { ...createGame(), over: true, glitch: 4 };
  for (const move of [catchJavier, hitTeammate, javierEscaped]) assert.deepEqual(move(over), over);
});

test("certificates require 500 points / el certificado requiere 500 puntos", () => {
  assert.equal(earnsCertificate(CERTIFICATE_POINTS - 1), false);
  assert.equal(earnsCertificate(CERTIFICATE_POINTS), true);
  for (const score of ["500", null, NaN, Infinity, -1]) assert.equal(earnsCertificate(score), false);
});

test("share text includes the score and a challenge link / el texto incluye la nota y un enlace de reto", () => {
  const game = { ...repeat(catchJavier, 4), timeLeft: 0, over: true };
  const text = shareText(game);
  assert.match(text, /4 of Javier's pushes/);
  assert.match(text, new RegExp(`\\?beat=${game.score}$`));
  assert.match(shareText(repeat(javierEscaped, 9)), /brought production down/);
});

test("challenges are read safely from the URL / los retos se leen de la URL de forma segura", () => {
  assert.equal(parseChallenge("?beat=120"), 120);
  for (const bad of [
    "",
    "?beat=",
    "?beat=0",
    "?beat=-5",
    "?beat=abc",
    "?beat=<script>",
    "?beat=999999999",
    "?other=1",
  ]) {
    assert.equal(parseChallenge(bad), null, bad);
  }
});

test("challenge results / resultados del reto", () => {
  const withScore = (score) => ({ ...createGame(), score });
  assert.equal(challengeResult(withScore(100), null), null);
  assert.equal(challengeResult(withScore(101), 100), "beaten");
  assert.equal(challengeResult(withScore(100), 100), "tie");
  assert.equal(challengeResult(withScore(99), 100), "lost");
});

test("the saved record is read safely / el récord guardado se lee de forma segura", () => {
  assert.equal(parseRecord("100000"), 100_000);
  assert.equal(parseRecord("100001"), 0);
  assert.equal(parseRecord("012"), 12);
  assert.equal(parseRecord("120"), 120);
  for (const bad of [null, "", "abc", "-5", "1e99", "999999999", "<script>"]) assert.equal(parseRecord(bad), 0, bad);
});

test("Javier gets a random face, never the same twice / Javier sale con una cara al azar, nunca repetida", () => {
  assert.equal(nextFace(-1, 0), 0);
  assert.equal(nextFace(-1, 0.999), JAVIER_FACES.length - 1);
  assert.equal(nextFace(0, 0), 1, "repeats move to the next face / si repite, pasa a la siguiente");
  assert.equal(nextFace(JAVIER_FACES.length - 1, 0.999), 0, "and wraps around / y vuelve al principio");
  for (let previous = 0; previous < JAVIER_FACES.length; previous++) {
    for (const random of [0, 0.25, 0.5, 0.75, 0.999]) {
      const face = nextFace(previous, random);
      assert.ok(face >= 0 && face < JAVIER_FACES.length && face !== previous, `${previous} → ${face}`);
    }
  }
});

test("every face has an animated image and a plain emoji / cada cara tiene imagen animada y emoji", () => {
  for (const face of [...JAVIER_FACES, CAUGHT_FACE]) {
    assert.ok(face.text && face.text !== "🧪", face.name);
    assert.ok(existsSync(new URL(`../assets/emoji/${face.name}.webp`, import.meta.url)), face.name);
  }
});

test("hitting an empty hole breaks the streak and the page / golpear un hueco vacío rompe la racha y la página", () => {
  const game = missHit(repeat(catchJavier, 2));
  assert.equal(game.combo, 0);
  assert.equal(glitchLevel(game), 1);
  assert.equal(game.score, repeat(catchJavier, 2).score, "no points lost / no se pierden puntos");
});
