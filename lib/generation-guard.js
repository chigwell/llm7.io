/**
 * A ref-backed lock prevents duplicate submissions before React commits
 * the disabled button state, including programmatic requestSubmit() calls.
 * @param {{ current: boolean }} inFlight
 * @param {() => Promise<void>} generate
 */
export async function runGenerationOnce(inFlight, generate) {
  if (inFlight.current) return;
  inFlight.current = true;
  try {
    await generate();
  } finally {
    inFlight.current = false;
  }
}
