import { useEffect, useMemo, useRef, useState } from 'react'

// A small, illustrative version of PitWall's strategy model, computed live.
// PIT_LOSS and CLIFF match the engine's constants; compound numbers are examples.
const LAPS = 57
const BASE_S = 90
const FUEL_S = 0.03 // seconds gained per lap as fuel burns off
const PIT_LOSS_S = 22
const CLIFF_S = 1.5
const COMPOUNDS = {
  S: { name: 'Soft', offset: -0.6, deg: 0.11, life: 18 },
  M: { name: 'Medium', offset: 0, deg: 0.07, life: 28 },
  H: { name: 'Hard', offset: 0.5, deg: 0.04, life: 40 },
}
const STRATEGIES = [
  { name: 'One stop', stints: [['M', 27], ['H', 30]], color: 'var(--series-1)', dash: null },
  { name: 'Two stop', stints: [['S', 17], ['M', 22], ['S', 18]], color: 'var(--series-2)', dash: '5 4' },
]

function simulate({ stints }) {
  const laps = []
  const pits = []
  let lap = 0
  stints.forEach(([key, len], i) => {
    const c = COMPOUNDS[key]
    for (let age = 0; age < len; age++, lap++) {
      const cliff = age >= c.life ? CLIFF_S : 0
      laps.push({ t: BASE_S + c.offset + c.deg * age + cliff - FUEL_S * lap, compound: c.name, age: age + 1 })
    }
    if (i < stints.length - 1) pits.push(lap)
  })
  const total = laps.reduce((s, l) => s + l.t, 0) + pits.length * PIT_LOSS_S
  return { laps, pits, total }
}

const fmtRace = (s) => {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${h}:${String(m).padStart(2, '0')}:${(s % 60).toFixed(1).padStart(4, '0')}`
}

const M = { l: 40, r: 14, t: 14, b: 30 }

export default function StrategyChart() {
  const runs = useMemo(() => STRATEGIES.map((s) => ({ ...s, ...simulate(s) })), [])
  const [hover, setHover] = useState(null)

  // Draw at the container's real pixel width so labels never scale down.
  const plot = useRef()
  const [W, setW] = useState(560)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(260, Math.round(e.contentRect.width))))
    ro.observe(plot.current)
    return () => ro.disconnect()
  }, [])
  const H = Math.round(Math.max(210, Math.min(260, W * 0.5)))
  const xTicks = W < 420 ? [1, 20, 40, LAPS] : [1, 10, 20, 30, 40, 50, LAPS]

  const all = runs.flatMap((r) => r.laps.map((l) => l.t))
  const y0 = Math.floor(Math.min(...all))
  const y1 = Math.ceil(Math.max(...all))
  const x = (lap) => M.l + ((lap - 1) / (LAPS - 1)) * (W - M.l - M.r)
  const y = (t) => M.t + (1 - (t - y0) / (y1 - y0)) * (H - M.t - M.b)
  const path = (laps) => laps.map((l, i) => `${i ? 'L' : 'M'}${x(i + 1).toFixed(1)} ${y(l.t).toFixed(1)}`).join('')
  const yTicks = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i)
  const delta = runs[1].total - runs[0].total
  const summary = `${runs[0].name} ${fmtRace(runs[0].total)}, ${runs[1].name} ${fmtRace(runs[1].total)}. ${
    delta < 0 ? runs[1].name : runs[0].name
  } is faster by ${Math.abs(delta).toFixed(1)} seconds over ${LAPS} laps.`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W
    const lap = Math.round(((px - M.l) / (W - M.l - M.r)) * (LAPS - 1)) + 1
    setHover(Math.min(LAPS, Math.max(1, lap)))
  }

  return (
    <figure className="chart">
      <figcaption>
        <span className="chart-title">Lap time by strategy</span>
        <span className="chart-sub">seconds · {LAPS} laps · pit loss {PIT_LOSS_S} s</span>
      </figcaption>

      <ul className="chart-legend">
        {runs.map((r) => (
          <li key={r.name}>
            <svg width="22" height="8" aria-hidden="true">
              <line x1="0" y1="4" x2="22" y2="4" stroke={r.color} strokeWidth="2" strokeDasharray={r.dash || undefined} />
            </svg>
            <span>{r.name}</span>
            <span className="chart-total">{fmtRace(r.total)}</span>
          </li>
        ))}
      </ul>

      <div className="chart-plot" ref={plot}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={summary}
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        >
          {yTicks.map((t) => (
            <g key={t}>
              <line className="chart-grid" x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} />
              <text className="chart-tick" x={M.l - 8} y={y(t) + 3.5} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {xTicks.map((l) => (
            <text key={l} className="chart-tick" x={x(l)} y={H - 10} textAnchor="middle">
              {l === 1 ? 'Lap 1' : l}
            </text>
          ))}

          {runs.map((r) => (
            <g key={r.name}>
              <path d={path(r.laps)} fill="none" stroke={r.color} strokeWidth="2" strokeDasharray={r.dash || undefined} strokeLinejoin="round" />
              {r.pits.map((lap) => (
                <g key={lap}>
                  <circle cx={x(lap)} cy={y(r.laps[lap - 1].t)} r="4.5" fill={r.color} stroke="var(--panel)" strokeWidth="2" />
                </g>
              ))}
            </g>
          ))}

          {hover && (
            <g pointerEvents="none">
              <line className="chart-cross" x1={x(hover)} x2={x(hover)} y1={M.t} y2={H - M.b} />
              {runs.map((r) => (
                <circle key={r.name} cx={x(hover)} cy={y(r.laps[hover - 1].t)} r="4" fill={r.color} stroke="var(--panel)" strokeWidth="2" />
              ))}
            </g>
          )}
        </svg>

        {hover && (
          <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }} data-flip={hover > LAPS * 0.6}>
            <strong>Lap {hover}</strong>
            {runs.map((r) => {
              const l = r.laps[hover - 1]
              return (
                <span key={r.name}>
                  <i style={{ background: r.color }} />
                  {r.name} · {l.t.toFixed(2)} s · {l.compound}, lap {l.age}
                </span>
              )
            })}
          </div>
        )}
      </div>

      <p className="chart-note">
        Dots mark pit stops. {delta < 0 ? runs[1].name : runs[0].name} wins by {Math.abs(delta).toFixed(1)} s here — change the
        degradation rate and the answer flips, which is the whole problem.
      </p>
    </figure>
  )
}
