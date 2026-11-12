// Scroll story: camera keyframes and overlay panel windows, keyed by progress 0–1.
// The aircraft sits at the origin, nose toward +X, about 20 units long.
//
// Each shot: where the camera is, what it looks at, and the world-space
// width/height that must stay visible (the rig pulls back on narrow screens).
export const CAMERA = [
  {
    t: 0,
    s: {
      pos: [27, -4, 29], look: [-6, 0.5, 5], fitW: 44, fitH: 14,
      portrait: { pos: [25, -9, 31], look: [0, -5, 0], fitW: 25, fitH: 30 },
    },
  },
  {
    t: 0.14,
    s: {
      pos: [25, -3, 31], look: [-6, 0.5, 5], fitW: 44, fitH: 14,
      portrait: { pos: [23, -8, 33], look: [0, -5, 0], fitW: 25, fitH: 30 },
    },
  },
  {
    t: 0.4,
    s: {
      pos: [1, 0.5, 46], look: [0, -3.2, 0], fitW: 27, fitH: 16,
      portrait: { pos: [1, 0.5, 46], look: [0, -6, 0], fitW: 23, fitH: 30 },
    },
  },
  {
    t: 0.47,
    s: {
      pos: [1, 0.5, 46], look: [0, -3.2, 0], fitW: 27, fitH: 16,
      portrait: { pos: [1, 0.5, 46], look: [0, -6, 0], fitW: 23, fitH: 30 },
    },
  },
  {
    t: 0.7,
    s: {
      pos: [-4, 50, 7], look: [-6.5, 0, 0], fitW: 40, fitH: 18,
      portrait: { pos: [0, 50, 19], look: [0, 0, 12], fitW: 24, fitH: 36 },
    },
  },
  {
    t: 0.79,
    s: {
      pos: [-4, 50, 7], look: [-6.5, 0, 0], fitW: 40, fitH: 18,
      portrait: { pos: [0, 50, 19], look: [0, 0, 12], fitW: 24, fitH: 36 },
    },
  },
  {
    t: 1,
    s: {
      pos: [-33, 8, 13], look: [0, -2.5, -8.5], fitW: 44, fitH: 16,
      portrait: { pos: [-33, 9, 9], look: [3, -5, 0], fitW: 18, fitH: 30 },
    },
  },
]

// [fade-in start, fully in, fade-out start, gone]
export const PANELS = {
  hero: [-1, -0.5, 0.1, 0.17],
  origin: [0.28, 0.35, 0.47, 0.54],
  airframe: [0.6, 0.66, 0.78, 0.85],
  final: [0.92, 0.97, 2, 3],
}

// Flight profile shown on the HUD.
export const MACH_MAX = 3.2
export const CEILING_M = 20700 // MiG-25 service ceiling
export const STAGES = [
  [0, 'Take-off'],
  [0.14, 'Climb'],
  [0.3125, 'Supersonic'], // Mach 1.00
  [0.6, 'Stratosphere'],
  [0.93, 'Mach 3.2'],
]
