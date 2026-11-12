import { lazy, Suspense, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { content } from './content'
import { pointer, scroller, scrollToId, story, tickStory } from './store'
import Overlay from './components/Overlay'
import Loader from './components/Loader'
import { Awards, Builds, Contact, Method, Stack, Work } from './components/Sections'

gsap.registerPlugin(ScrollTrigger)

// Three.js is the bulk of the bundle — load it after the page text paints.
const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = reduceMotion ? null : new Lenis({ lerp: 0.1 })
    scroller.lenis = lenis
    lenis?.on('scroll', ScrollTrigger.update)
    // The loader (a child, so its effect ran first) holds scrolling until it's done.
    if (document.documentElement.classList.contains('is-loading')) lenis?.stop()

    const tick = (time, deltaMs) => {
      lenis?.raf(time * 1000)
      tickStory(deltaMs / 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Debug: ?p=0.5 pins the story to that point (handy for screenshots).
    const debugP = parseFloat(new URLSearchParams(window.location.search).get('p'))
    const pinned = !Number.isNaN(debugP)
    if (pinned) story.target = story.current = debugP
    const trigger = ScrollTrigger.create({
      trigger: '#story',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        if (!pinned) story.target = self.progress
      },
    })

    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove)

    return () => {
      window.removeEventListener('pointermove', onMove)
      trigger.kill()
      gsap.ticker.remove(tick)
      lenis?.destroy()
      scroller.lenis = null
    }
  }, [])

  return (
    <>
      <div className="canvas-wrap" aria-hidden="true">
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </div>
      <Overlay />
      <Loader />
      <nav className="nav">
        <button className="brand" onClick={() => (scroller.lenis ? scroller.lenis.scrollTo(0) : window.scrollTo(0, 0))}>
          <span className="monogram">AK</span>
          <span className="handle">{content.handle}</span>
        </button>
        <div>
          <button onClick={() => scrollToId('builds')}>Builds</button>
          <button onClick={() => scrollToId('method')}>Method</button>
          <button className="nav-wide" onClick={() => scrollToId('work')}>
            Work
          </button>
          <button onClick={() => scrollToId('contact')}>Contact</button>
        </div>
      </nav>
      <main>
        <div id="story" aria-hidden="true" />
        <Builds />
        <Method />
        <Work />
        <Stack />
        <Awards />
        <Contact />
      </main>
    </>
  )
}
