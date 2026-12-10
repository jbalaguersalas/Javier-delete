import assert from "node:assert/strict";
import { test } from "node:test";
import { NAME_MAX, parseChoice, parseName, toSlug } from "../certificate/validation.js";

test("accepts normal names, with accents / acepta nombres normales, con tildes", () => {
  assert.equal(parseName("Ada Lovelace"), "Ada Lovelace");
  assert.equal(parseName("José Núñez-O'Brien"), "José Núñez-O'Brien");
  assert.equal(parseName("  Ana   María  "), "Ana María");
  assert.equal(parseName(""), "");
});

test("rejects HTML, scripts and symbols / rechaza HTML, scripts y símbolos", () => {
  for (const bad of [
    "<script>alert(1)</script>",
    "<img src=x onerror=alert(1)>",
    "java" + "script:alert(1)",
    "a\u0000b",
    "${7*7}",
    "\u202Eevil",
  ]) {
    assert.equal(parseName(bad), null, bad);
  }
});

test("rejects names that are too long / rechaza nombres demasiado largos", () => {
  assert.equal(parseName("a".repeat(NAME_MAX)), "a".repeat(NAME_MAX));
  assert.equal(parseName("a".repeat(NAME_MAX + 1)), null);
});

test("handles missing input / soporta entradas vacías", () => {
  assert.equal(parseName(undefined), "");
  assert.equal(parseName(null), "");
});

test("only accepts known options / solo acepta opciones conocidas", () => {
  assert.equal(parseChoice("en", ["es", "en"]), "en");
  assert.equal(parseChoice("fr", ["es", "en"]), "es");
  assert.equal(parseChoice("__proto__", ["es", "en"]), "es");
});

test("builds safe file names / crea nombres de archivo seguros", () => {
  assert.equal(toSlug("José Núñez"), "jose-nunez");
  assert.equal(toSlug("../../etc/passwd"), "etc-passwd");
  assert.equal(toSlug("!!!"), "");
});
