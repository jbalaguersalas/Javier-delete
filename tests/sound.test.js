import assert from "node:assert/strict";
import { test } from "node:test";
import { SOUNDS, createSound } from "../shared/sound.js";

// Minimal fake of the Web Audio API that records what is played.
// Imitación mínima de la Web Audio API que apunta lo que suena.
function fakeAudio() {
  const log = { contexts: 0, started: 0, resumed: 0, suspended: 0 };
  const param = () => ({ value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} });
  const node = () => ({ connect() {}, disconnect() {}, gain: param() });
  class FakeContext {
    constructor() {
      log.contexts++;
      this.state = "running";
      this.currentTime = 0;
      this.sampleRate = 8000;
      this.destination = {};
    }
    createGain = () => node();
    createOscillator = () => ({ ...node(), frequency: param(), start: () => log.started++, stop() {} });
    createBuffer = (_channels, length) => ({ getChannelData: () => new Float32Array(length) });
    createBufferSource = () => ({ ...node(), start: () => log.started++, stop() {} });
    resume = () => log.resumed++;
    suspend = () => log.suspended++;
  }
  return { log, FakeContext };
}

function memoryStorage(initial = {}) {
  const data = new Map(Object.entries(initial));
  return { get: (k) => data.get(k) ?? null, set: (k, v) => data.set(k, v), data };
}

test("sound is off by default and plays nothing / el sonido está apagado por defecto y no suena nada", () => {
  const { log, FakeContext } = fakeAudio();
  const sound = createSound({ AudioContextClass: FakeContext, storage: memoryStorage() });
  assert.equal(sound.enabled, false);
  sound.play("catch");
  sound.unlock();
  assert.equal(log.contexts, 0, "no audio context is even created / ni siquiera se crea el contexto");
});

test("turning it on plays every note and remembers the choice / al encenderlo suena y se recuerda", () => {
  const { log, FakeContext } = fakeAudio();
  const storage = memoryStorage();
  const sound = createSound({ AudioContextClass: FakeContext, storage });
  sound.setEnabled(true);
  sound.play("alarm");
  assert.equal(log.started, SOUNDS.alarm.length);
  assert.equal(storage.data.get("jv-sound"), "on");
  assert.equal(createSound({ AudioContextClass: FakeContext, storage }).enabled, true);
});

test("turning it off suspends the audio / al apagarlo se suspende el audio", () => {
  const { log, FakeContext } = fakeAudio();
  const sound = createSound({ AudioContextClass: FakeContext, storage: memoryStorage({ "jv-sound": "on" }) });
  sound.play("catch");
  sound.setEnabled(false);
  sound.play("catch");
  assert.equal(log.suspended, 1);
  assert.equal(log.started, SOUNDS.catch.length);
});

test("works without Web Audio and ignores unknown sounds / funciona sin Web Audio e ignora sonidos desconocidos", () => {
  const sound = createSound({ AudioContextClass: undefined, storage: memoryStorage({ "jv-sound": "on" }) });
  assert.doesNotThrow(() => sound.play("catch"));
  const { log, FakeContext } = fakeAudio();
  const other = createSound({ AudioContextClass: FakeContext, storage: memoryStorage({ "jv-sound": "on" }) });
  assert.doesNotThrow(() => other.play("does-not-exist"));
  assert.equal(log.started, 0);
});

test("every sound is well formed / todos los sonidos están bien formados", () => {
  for (const [name, notes] of Object.entries(SOUNDS)) {
    assert.ok(notes.length > 0, name);
    for (const note of notes) {
      assert.ok(note.d > 0 && note.d <= 2, `${name}: duration`);
      assert.ok(note.noise || note.f > 0, `${name}: frequency`);
      assert.ok((note.v ?? 0.5) <= 1, `${name}: volume`);
    }
  }
});
