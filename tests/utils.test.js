import assert from "node:assert/strict";
import { test } from "node:test";
import { createScheduler, pick, rand, safeStorage } from "../shared/utils.js";

test("rand and pick stay in range / rand y pick no se salen del rango", () => {
  for (let i = 0; i < 500; i++) {
    const n = rand(3, 7);
    assert.ok(Number.isInteger(n) && n >= 3 && n <= 7, String(n));
    assert.ok(["a", "b"].includes(pick(["a", "b"])));
  }
});

test("the scheduler stops intervals and timeouts / el planificador para intervalos y timeouts", (t) => {
  t.mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
  const timers = createScheduler();
  let ticks = 0;
  let fired = false;
  timers.every(100, () => ticks++);
  timers.after(500, () => (fired = true));

  t.mock.timers.tick(250);
  timers.clear();
  t.mock.timers.tick(1000);

  assert.equal(ticks, 2);
  assert.equal(fired, false);
});

test("blocked storage never throws / el almacenamiento bloqueado nunca lanza errores", () => {
  const blocked = safeStorage(() => {
    throw new DOMException("blocked", "SecurityError");
  });
  assert.equal(blocked.get("x"), null);
  assert.doesNotThrow(() => blocked.set("x", "1"));

  const memory = new Map();
  const working = safeStorage(() => ({ getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) }));
  working.set("record", "42");
  assert.equal(working.get("record"), "42");
});
