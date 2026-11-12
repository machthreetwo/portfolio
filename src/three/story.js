// Scroll story: camera keyframes and overlay panel windows, keyed by progress 0–1.
// The aircraft sits at the origin, nose toward +X, about 20 units long.
//
// Each shot: where the camera is, what it looks at, and the world-space
// width/height that must stay visible (the rig pulls back on narrow screens).
const HERO = {
  pos: [27, -4, 29], look: [-6, 0.5, 5], fitW: 44, fitH: 14,
  portrait: { pos: [25, -9, 31], look: [0, -5, 0], fitW: 25, fitH: 30 },
}
const SIDE = {
  pos: [1, 0.5, 46], look: [0, -3.2, 0], fitW: 27, fitH: 16,
  portrait: { pos: [1, 0.5, 46], look: [0, -6, 0], fitW: 23, fitH: 30 },
}
const TOP = {
  pos: [-4, 50, 7], look: [-6.5, 0, 0], fitW: 40, fitH: 18,
  portrait: { pos: [0, 50, 19], look: [0, 0, 12], fitW: 24, fitH: 36 },
}

export const CAMERA = [
  { t: 0, s: HERO },
  { t: 0.1, s: HERO },
  { t: 0.42, s: SIDE },
  { t: 0.58, s: SIDE },
  { t: 0.86, s: TOP },
  { t: 1, s: TOP },
]

// [fade-in start, fully in, fade-out start, gone]
export const PANELS = {
  hero: [-1, -0.5, 0.1, 0.18],
  origin: [0.34, 0.42, 0.58, 0.66],
  airframe: [0.78, 0.86, 2, 3],
}

// Flight profile shown on the HUD.
export const MACH_MAX = 3.2
