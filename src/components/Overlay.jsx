import { useEffect, useRef } from 'react'
import { content } from '../content'
import { onStory, scrollToId } from '../store'
import { fade } from '../lib/timeline'
import { CEILING_M, MACH_MAX, PANELS, STAGES } from '../three/story'

// Fixed text panels over the canvas. Opacity is driven imperatively from the
// same damped progress the 3D scene uses, so text and motion stay locked.
export default function Overlay() {
  const root = useRef()
  const panels = useRef({})
  const bar = useRef()
  const mach = useRef()
  const alt = useRef()
  const stage = useRef()
  const hud = useRef()
  const shock = useRef()

  useEffect(() => {
    let last = -1
    let lastMach = 0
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
      const m = q * MACH_MAX
      mach.current.textContent = m.toFixed(2)
      alt.current.textContent = Math.round((q * CEILING_M) / 10) * 10
      hud.current.classList.toggle('supersonic', m >= 1)
      // Breaking the sound barrier: fire the shock ring on the way up.
      if (lastMach < 1 && m >= 1) {
        shock.current.classList.remove('boom')
        void shock.current.offsetWidth
        shock.current.classList.add('boom')
      }
      lastMach = m
      stage.current.textContent = STAGES.findLast(([t]) => p >= t)[1]
    })
  }, [])

  const panel = (id) => ({ ref: (el) => (panels.current[id] = el), className: `panel panel-${id}` })
  const [first, ...rest] = content.name.split(' ')
  const { origin, airframe, closing } = content

  return (
    <div className="overlay" ref={root}>
      <div className="progress" ref={bar} />
      <div className="shock" ref={shock} aria-hidden="true" />

      <div className="hud" ref={hud} aria-hidden="true">
        <div className="hud-cell">
          <span className="hud-label">Mach</span>
          <span className="hud-value" ref={mach}>
            0.00
          </span>
        </div>
        <div className="hud-cell">
          <span className="hud-label">Alt · m</span>
          <span className="hud-value small" ref={alt}>
            0
          </span>
        </div>
        <span className="hud-stage" ref={stage}>
          Take-off
        </span>
      </div>

      <section {...panel('hero')}>
        <p className="status">
          <span className="dot" />
          {content.status}
        </p>
        <h1>
          {first} <span className="hollow">{rest.join(' ')}</span>
        </h1>
        <p className="lede">{content.tagline}</p>
        <p className="eyebrow muted">{content.role}</p>
        <p className="scroll-cue">Scroll to climb</p>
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

      <section {...panel('final')}>
        <h2 className="big">
          {closing[0]}
          <br />
          <span className="hollow">{closing[1]}</span>
        </h2>
        <div className="actions">
          <button className="btn primary" onClick={() => scrollToId('builds')}>
            See what I'm building
          </button>
          <button className="btn" onClick={() => scrollToId('contact')}>
            Get in touch
          </button>
        </div>
      </section>
    </div>
  )
}
