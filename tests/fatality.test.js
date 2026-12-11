import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import {
  EFFECT_EMOJI,
  FATALITY_EFFECTS,
  FATALITY_SCRIPT,
  MAX_CANCEL_BUTTONS,
  TAUNTS,
  nextCancelCount,
} from "../demo/js/fatality-script.js";

test("the script is in order and lasts about 20 seconds / el guion va en orden y dura unos 20 segundos", () => {
  const times = FATALITY_SCRIPT.map((step) => step.at);
  assert.deepEqual(
    times,
    [...times].sort((a, b) => a - b),
  );
  assert.equal(times[0], 0);
  assert.ok(times.at(-1) >= 18_000 && times.at(-1) <= 22_000, `ends at ${times.at(-1)} ms`);
});

test("every step is bilingual and uses a known effect / cada paso es bilingüe y usa un efecto conocido", () => {
  for (const step of [...FATALITY_SCRIPT, ...TAUNTS]) assert.ok(step.en && step.es, JSON.stringify(step));
  for (const step of FATALITY_SCRIPT) assert.ok(FATALITY_EFFECTS.includes(step.effect), step.effect);
});

test("it always ends with the truth: nothing happened / siempre acaba con la verdad: no ha pasado nada", () => {
  const last = FATALITY_SCRIPT.at(-1);
  assert.equal(last.effect, "reveal");
  assert.match(last.en, /nothing happened/i);
  assert.match(last.es, /no ha pasado nada/i);
});

test("Cancel buttons double, up to a maximum / los botones Cancelar se duplican, hasta un máximo", () => {
  assert.equal(nextCancelCount(0), 2);
  assert.equal(nextCancelCount(1), 2);
  assert.equal(nextCancelCount(2), 4);
  assert.equal(nextCancelCount(8), MAX_CANCEL_BUTTONS);
  assert.equal(nextCancelCount(MAX_CANCEL_BUTTONS), MAX_CANCEL_BUTTONS);
});

test("every effect has an animated emoji that exists / cada efecto tiene un emoji animado que existe", () => {
  for (const effect of FATALITY_EFFECTS) {
    const emoji = EFFECT_EMOJI[effect];
    assert.ok(emoji?.text, effect);
    assert.ok(existsSync(new URL(`../assets/emoji/${emoji.name}.webp`, import.meta.url)), emoji.name);
  }
});
