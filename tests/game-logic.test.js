import assert from "node:assert/strict";
import { test } from "node:test";
import {
  GAME_SECONDS,
  MAX_DAMAGE,
  catchJavier,
  createGame,
  hitTeammate,
  javierEscaped,
  nextCharacter,
  parseRecord,
  rank,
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

test("the saved record is read safely / el récord guardado se lee de forma segura", () => {
  assert.equal(parseRecord("120"), 120);
  for (const bad of [null, "", "abc", "-5", "1e99", "999999999", "<script>"]) assert.equal(parseRecord(bad), 0, bad);
});
