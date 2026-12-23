/**
 * Returns a uniformly distributed integer in [0, max) from the browser's
 * cryptographically secure random source. Values past the largest multiple of
 * max are redrawn so that no result is more likely than another.
 */
export function secureRandomInt(max: number): number {
  if (!Number.isInteger(max) || max < 1 || max > 2 ** 32) {
    throw new RangeError("max must be an integer between 1 and 2^32");
  }

  const limit = 2 ** 32 - (2 ** 32 % max);
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);

  return buffer[0] % max;
}
