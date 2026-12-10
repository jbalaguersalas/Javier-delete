import assert from "node:assert/strict";
import { test } from "node:test";
import { TIERS, kofiUrl } from "../shared/support.js";

test("the project Ko-fi user builds a real link / el usuario de Ko-fi del proyecto crea un enlace real", () => {
  assert.equal(kofiUrl(), "https://ko-fi.com/Shema0");
});

test("no Ko-fi user means no link / sin usuario de Ko-fi no hay enlace", () => {
  assert.equal(kofiUrl(""), null);
  assert.equal(kofiUrl("   "), null);
});

test("a valid user builds the Ko-fi link / un usuario válido crea el enlace", () => {
  assert.equal(kofiUrl("shema"), "https://ko-fi.com/shema");
  assert.equal(kofiUrl(" Shema_2026 "), "https://ko-fi.com/Shema_2026");
});

test("strange users never build a link / los usuarios raros nunca crean enlace", () => {
  for (const bad of ["../admin", "a b", "java" + "script:alert(1)", "x?y=1", "<b>", "a".repeat(41)]) {
    assert.equal(kofiUrl(bad), null, bad);
  }
});

test("every tier is complete and bilingual / cada nivel está completo y en dos idiomas", () => {
  for (const tier of TIERS) {
    assert.ok(tier.amount > 0 && tier.en && tier.es && tier.note.en && tier.note.es, JSON.stringify(tier));
  }
});
