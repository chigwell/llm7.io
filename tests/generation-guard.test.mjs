import test from "node:test";
import assert from "node:assert/strict";
import { runGenerationOnce } from "../lib/generation-guard.js";

test("duplicate submissions are ignored until the current generation finishes", async (t) => {
  const inFlight = { current: false };
  let resolve;
  const generate = t.mock.fn(() => new Promise((done) => { resolve = done; }));
  const first = runGenerationOnce(inFlight, generate);

  assert.equal(inFlight.current, true);
  await runGenerationOnce(inFlight, generate);
  await runGenerationOnce(inFlight, generate);
  assert.equal(generate.mock.callCount(), 1);
  resolve();
  await first;
  assert.equal(inFlight.current, false);

  const next = runGenerationOnce(inFlight, generate);
  assert.equal(generate.mock.callCount(), 2);
  resolve();
  await next;
});

test("a rejected generation releases the lock and allows retry", async () => {
  const inFlight = { current: false };
  await assert.rejects(runGenerationOnce(inFlight, async () => {
    throw new Error("request failed");
  }), /request failed/);
  assert.equal(inFlight.current, false);
  let retried = false;
  await runGenerationOnce(inFlight, async () => { retried = true; });
  assert.equal(retried, true);
});

test("separate demo instances do not block each other", async () => {
  const chat = { current: false };
  const image = { current: false };
  let resolve;
  const pending = runGenerationOnce(chat, () => new Promise((done) => { resolve = done; }));
  let imageStarted = false;
  await runGenerationOnce(image, async () => { imageStarted = true; });
  assert.equal(imageStarted, true);
  assert.equal(chat.current, true);
  resolve();
  await pending;
});
