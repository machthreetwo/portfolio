import { useEffect, useRef } from 'react'
import { content } from '../content'
import { onStory } from '../store'
import { fade } from '../lib/timeline'
import { MACH_MAX, PANELS } from '../three/story'

// Fixed text panels over the canvas. Opacity is driven imperatively from the
// same damped progress the 3D scene uses, so text and motion stay locked.
export default function Overlay() {
  const root = useRef()
  const panels = useRef({})
  const bar = useRef()
  const mach = useRef()

  useEffect(() => {
    let last = -1
    return onStory((p) => {
      if (p === last) return
      last = p
      for (const [id, range] of Object.entries(PANELS)) {
        const el = panels.current[id]
        const o = fade(p, range)
        el.style.opacity = o
        el.style.transform = `translateY(${(1 - o) * 24}px)`
        el.style.visibility = o < 0.01 ? 'hidden' : 'visible'
      }
      const q = Math.min(1, Math.max(0, p))
      bar.current.style.transform = `scaleX(${q})`
      // Sky darkens from dusk at the runway to near-black at the ceiling.
      root.current.parentElement.style.setProperty('--alt', q.toFixed(3))
      mach.current.textContent = (q * MACH_MAX).toFixed(2)
    })
  }, [])

  const panel = (id) => ({ ref: (el) => (panels.current[id] = el), className: `panel panel-${id}` })
  const { origin, airframe } = content

  return (
    <div className="overlay" ref={root}>
      <div className="progress" ref={bar} />
      <div className="hud" aria-hidden="true">
        <span className="hud-label">Mach</span>
        <span className="hud-value" ref={mach}>
          0.00
        </span>
      </div>

      <section {...panel('hero')}>
        <p className="eyebrow muted">{content.role}</p>
        <h1>{content.name}</h1>
        <p className="lede">{content.tagline}</p>
        <p className="scroll-cue">Scroll down</p>
      </section>

      <section {...panel('origin')}>
        <p className="eyebrow">{origin.eyebrow}</p>
        <h2>{origin.title}</h2>
        <p className="lede">{origin.text}</p>
      </section>

      <section {...panel('airframe')}>
        <p className="eyebrow">{airframe.eyebrow}</p>
        <h2>{airframe.title}</h2>
        <p className="lede">{airframe.text}</p>
        <dl className="specs">
          {airframe.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
