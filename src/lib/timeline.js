export const clamp01 = (v) => Math.min(1, Math.max(0, v))

export const lerp = (a, b, t) => a + (b - a) * t

export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

// Opacity envelope: fades in over [a, b], holds, fades out over [c, d].
export function fade(p, [a, b, c, d]) {
  if (p < a || p > d) return 0
  if (p < b) return (p - a) / (b - a)
  if (p > c) return 1 - (p - c) / (d - c)
  return 1
}

// Deterministic PRNG so the "random" layout is identical on every load.
export function seeded(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
