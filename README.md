# Portfolio

A scroll-driven 3D portfolio built around a MiG-25 Foxbat: scrolling climbs the aircraft from take-off to Mach 3.2, then the page opens into current builds, method and earlier work.

Built with Vite, React, React Three Fiber, drei, GSAP ScrollTrigger and Lenis. Live at [machthreetwo.tech](https://machthreetwo.tech).

## Develop

```bash
npm install
npm run dev
```

## Editing the content

All copy lives in **`src/content.js`**: hero text, the three flagship builds (with their "surface" line and "below it" list), principles, earlier projects, stack, hackathons and contact links. Add an email or LinkedIn under `contact`.

## Features

- Scroll story with four camera shots of the aircraft, a Mach and altitude HUD, and a shock ring at Mach 1
- Afterburners and speed streaks that follow scroll progress; the sky darkens with altitude
- Flagship builds shown as an iceberg: what the user sees, then the engineering underneath
- A live lap-time chart for PitWall, computed in the browser from a small tyre model
- Responsive camera: every shot declares what must stay in frame, and portrait screens get their own framing

## How it works

| File | Purpose |
|---|---|
| `public/foxbat.glb` | The airframe, exported from a Blender Python script that builds it from published MiG-25P dimensions |
| `src/three/story.js` | Camera keyframes, overlay panel ranges and the flight profile |
| `src/three/Foxbat.jsx` | Aircraft, afterburner plumes and speed streaks, animated from scroll progress |
| `src/three/Scene.jsx` | Canvas, procedural lighting, stars and the camera rig |
| `src/components/Overlay.jsx` | Fixed HTML panels and HUD synced to the same progress value |
| `src/components/Sections.jsx` | Builds, method, earlier work, hackathons and contact |
| `src/components/StrategyChart.jsx` | PitWall strategy chart |
| `src/store.js` | Damped scroll progress and loader state shared by the scene and the HTML |

Tip: append `?p=0.5` to the URL to freeze the story at that point, which is useful when tweaking a shot.
