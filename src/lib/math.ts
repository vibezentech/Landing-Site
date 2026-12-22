export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** How far `value` is between `from` and `to`, limited to 0-1. */
export const progress = (value: number, from: number, to: number) =>
  clamp01((value - from) / (to - from));

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
