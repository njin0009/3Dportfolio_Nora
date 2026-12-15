import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react'
import { islands } from '../content/journey'
import { sceneBubbles } from '../content/products'
import { stops, StopIcon } from './Stops'

const number = (n: number) => String(n).padStart(2, '0')

/** Station positions on the neon track, one per island, left to right. */
const points: [number, number][] = [
  [72, 150],
  [172, 86],
  [276, 148],
  [376, 88],
  [478, 150],
  [578, 90],
  [690, 128],
]
const bands: [string, number, number][] = [
  ['Hi', 0, 0],
  ['China · Sweden', 1, 2],
  ['Australia', 3, 6],
]

/** Smooth Catmull-Rom curve through the stations, written as cubic Béziers. */
function curve(pts: [number, number][]) {
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`
  }
  return d
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Props = { level: number; visited: number[]; order: number[]; go: (index: number) => void }

/**
 * The career map as a track: a probe travels the neon line one stop at a time,
 * the way the first portfolio did, and the card under it follows the probe.
 */
export default function Track({ level, visited, order, go }: Props) {
  // Positions on the track run in viewing order; `order` maps each to its island.
  const here = order.indexOf(level)
  const d = useMemo(() => curve(points), [])
  const line = useRef<SVGPathElement>(null)
  const trail = useRef<SVGPathElement>(null)
  const probe = useRef<SVGGElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const lengths = useRef<number[]>([])
  const pos = useRef(0)
  const target = useRef(here)
  const moving = useRef(false)
  const [at, setAt] = useState(here)

  function place(length: number) {
    pos.current = length
    const path = line.current
    if (!path) return
    const p = path.getPointAtLength(length)
    probe.current?.setAttribute('transform', `translate(${p.x} ${p.y})`)
    trail.current?.setAttribute('stroke-dasharray', `${length} 4000`)
  }

  // Find where each station sits along the path. x only grows along the track.
  useLayoutEffect(() => {
    const path = line.current!
    const total = path.getTotalLength()
    lengths.current = points.map(([x]) => {
      let lo = 0,
        hi = total
      for (let k = 0; k < 30; k++) {
        const mid = (lo + hi) / 2
        if (path.getPointAtLength(mid).x < x) lo = mid
        else hi = mid
      }
      return (lo + hi) / 2
    })
    place(lengths.current[here])
  }, [])

  /** Travel to the target one station at a time, pausing at each. */
  function travel() {
    if (moving.current) return
    const from = at
    const goal = target.current
    if (from === goal) return
    const step = from + Math.sign(goal - from)
    const start = pos.current,
      end = lengths.current[step]
    if (calm()) {
      place(lengths.current[goal])
      setAt(goal)
      return
    }
    moving.current = true
    const t0 = performance.now(),
      ms = 560
    const frame = (now: number) => {
      const k = Math.min((now - t0) / ms, 1)
      place(start + (end - start) * ease(k))
      if (k < 1) requestAnimationFrame(frame)
      else
        window.setTimeout(() => {
          moving.current = false
          setAt(step)
        }, 110)
    }
    requestAnimationFrame(frame)
  }
  // Each arrival triggers the next leg until the probe reaches the target.
  useEffect(travel, [at])

  function aim(index: number) {
    target.current = Math.max(0, Math.min(points.length - 1, index))
    travel()
  }
  const step = (dir: number) => aim((moving.current ? target.current : at) + dir)

  // Arrow keys, Enter, the mouse wheel and swipes all move one stop.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') step(1)
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') step(-1)
      else if (e.key === 'Enter' && e.target === document.querySelector('dialog')) go(order[at])
      else return
      e.preventDefault()
    }
    let lock = 0,
      sx = 0,
      sy = 0
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const now = performance.now()
      if (now < lock || Math.abs(delta) < 14) return
      lock = now + 650
      step(delta > 0 ? 1 : -1)
    }
    const down = (e: TouchEvent) => {
      sx = e.touches[0].clientX
      sy = e.touches[0].clientY
    }
    const up = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - sx,
        dy = e.changedTouches[0].clientY - sy
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
    }
    const el = strip.current!
    window.addEventListener('keydown', key)
    el.addEventListener('wheel', wheel, { passive: false })
    el.addEventListener('touchstart', down, { passive: true })
    el.addEventListener('touchend', up, { passive: true })
    return () => {
      window.removeEventListener('keydown', key)
      el.removeEventListener('wheel', wheel)
      el.removeEventListener('touchstart', down)
      el.removeEventListener('touchend', up)
    }
  })

  const isle = order[at]
  const stop = stops[isle]
  const shipped = sceneBubbles[isle].filter((b) => b.url).length
  const tag = (i: number) => (i === order[0] ? '' : number(i) + ' ')
  const seen = new Set(visited)

  return (
    <div className="track">
      <div className="track-head">
        <div>
          <p className="minor">Career map · China → Sweden → Australia</p>
          <h2>Pick a stop</h2>
        </div>
        <p className="shards" aria-live="polite">
          <Sparkles size={16} /> {seen.size}/{islands.length} visited
        </p>
      </div>
      <div className="strip" ref={strip}>
        <svg viewBox="0 0 760 230" role="group" aria-label="Career track">
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {bands.map(([label, a, b]) => (
            <text key={label} className="band" x={(points[a][0] + points[b][0]) / 2} y={214}>
              {label}
            </text>
          ))}
          <path ref={line} d={d} className="rail" />
          <path ref={trail} d={d} className="lit" filter="url(#glow)" />
          {points.map(([x, y], p) => {
            const i = order[p]
            return (
              <g
                key={i}
                className={
                  'station' +
                  (p === at ? ' on' : '') +
                  (seen.has(i) ? ' seen' : '') +
                  (i === level ? ' here' : '')
                }
                transform={`translate(${x} ${y})`}
                role="button"
                tabIndex={-1}
                aria-label={`Travel to ${stops[i].name}`}
                onClick={() => aim(p)}
              >
                <circle r="26" className="hit" />
                <circle r="12" className="node" />
                <text y={p % 2 ? -26 : 36} className="label">
                  {tag(i)}
                  <tspan className="name">{stops[i].name}</tspan>
                </text>
                {i === level && (
                  <text y={p % 2 ? 36 : -24} className="pin">
                    You are here
                  </text>
                )}
              </g>
            )
          })}
          <g ref={probe} className="probe" filter="url(#glow)">
            <circle r="17" className="halo" />
            <path d="M0,-9 L8,0 L0,9 L-8,0 Z" />
          </g>
        </svg>
        <p className="hint">Scroll, swipe or use ← → to travel one stop at a time</p>
      </div>
      <div className="stop-card" key={at}>
        <img src={'./images/stage-' + isle + '.webp'} alt="" />
        <div>
          <p className="minor">
            <StopIcon level={isle} /> {isle === order[0] ? 'Cover' : 'Stop ' + number(isle)} ·{' '}
            {stop.where}
          </p>
          <h3>{stop.name}</h3>
          <p className="lead">{stop.title}</p>
          <ul className="chips">
            <li>{stop.skill}</li>
            <li>
              <MapPin size={13} /> {stop.work}
            </li>
            {shipped > 0 && <li className="hot">{shipped} things to open</li>}
          </ul>
          <div className="stop-actions">
            <button
              className="round"
              onClick={() => step(-1)}
              disabled={at === 0 && target.current === 0}
              aria-label="Previous stop"
            >
              <ChevronLeft />
            </button>
            <button className="primary" onClick={() => go(isle)}>
              {isle === level ? 'Back to this stop' : 'Go to this stop'} <ArrowRight />
            </button>
            <button
              className="round"
              onClick={() => step(1)}
              disabled={at === points.length - 1 && target.current === at}
              aria-label="Next stop"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
