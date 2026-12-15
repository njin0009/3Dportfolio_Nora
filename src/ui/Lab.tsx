import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, Lightbulb } from 'lucide-react'
import { lab, output, type LabProject } from '../content/products'
import type { Star } from '../content/journey'
import { BubbleFace } from './Bubbles'

const starLabels = [
  ['situation', 'S', 'Situation'],
  ['task', 'T', 'Task'],
  ['action', 'A', 'Action'],
  ['result', 'R', 'Result'],
] as const

export function StarGrid({ star }: { star: Star }) {
  return (
    <ol className="star">
      {starLabels.map(([key, letter, label]) => (
        <li key={key} className={key}>
          <i aria-hidden="true">{letter}</i>
          <small>{label}</small>
          <p>{star[key]}</p>
        </li>
      ))}
    </ol>
  )
}

/** Each output is its own bubble, so every piece can be opened on its own. */
export function OutputRow({ ids }: { ids: string[] }) {
  if (!ids.length) return null
  return (
    <ul className="outputs">
      {ids.map((id) => {
        const o = output(id)
        return (
          <li key={id} style={{ '--hue': o.hue } as CSSProperties}>
            <a href={o.url} target="_blank" rel="noreferrer">
              <BubbleFace icon={o.icon} />
              <span>
                <b>{o.name}</b>
                <small>
                  {o.kind} <ArrowUpRight size={12} />
                </small>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Card({ item, go }: { item: LabProject; go: (level: number) => void }) {
  const Icon = item.icon
  return (
    <article className="lab-card" style={{ '--hue': item.hue } as CSSProperties} key={item.id}>
      <p className="minor">
        {item.role} · {item.when}
      </p>
      <h3>
        <Icon aria-hidden="true" /> {item.name}
      </h3>
      <p className="lead">{item.summary}</p>
      <ul className="big-stats">
        {item.stats.map(([value, label]) => (
          <li key={label}>
            <b>{value}</b>
            <small>{label}</small>
          </li>
        ))}
      </ul>
      <OutputRow ids={item.outputs} />
      {!item.outputs.length && <p className="plain">Internal work, so there’s no public link.</p>}
      {item.lessons && (
        <ul className="lessons">
          {item.lessons.map((l) => (
            <li key={l}>
              <Lightbulb size={16} aria-hidden="true" /> {l}
            </li>
          ))}
        </ul>
      )}
      {item.star && (
        <details className="star-box">
          <summary>STAR in 30 seconds</summary>
          <StarGrid star={item.star} />
        </details>
      )}
      {item.level !== undefined && (
        <button className="story-link" onClick={() => go(item.level!)}>
          Play this chapter <ArrowRight size={16} />
        </button>
      )}
    </article>
  )
}

/** Project crystals orbit a lab core. Tap one to open its card. */
export default function Lab({ go }: { go: (level: number) => void }) {
  const [pick, setPick] = useState<string | null>(null)
  const [paused, setPaused] = useState(false)
  const ring = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ring.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0,
      angle = 0,
      last = performance.now()
    const place = () => {
      const crystals = el.querySelectorAll<HTMLElement>('.crystal')
      crystals.forEach((c, i) => {
        const a = angle + (i / crystals.length) * Math.PI * 2
        const depth = (Math.sin(a) + 1) / 2
        c.style.setProperty('--x', (50 + 40 * Math.cos(a)).toFixed(2) + '%')
        c.style.setProperty('--y', (50 + 28 * Math.sin(a)).toFixed(2) + '%')
        c.style.setProperty('--s', (0.72 + 0.28 * depth).toFixed(3))
        c.style.zIndex = String(Math.round(depth * 10) + 1)
      })
    }
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(60, now - last)
      last = now
      if (!paused && !reduce) angle += dt * 0.00012
      place()
    }
    place()
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused])
  useEffect(() => {
    if (pick) card.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [pick])
  const item = lab.find((p) => p.id === pick)
  return (
    <div className="lab">
      <p className="minor">Project lab · {lab.length} crystals</p>
      <h2>Tap a crystal</h2>
      <div
        className="orbit"
        ref={ring}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="core" aria-hidden="true">
          <img src="./orbit.svg" alt="" />
        </div>
        <div className="path" aria-hidden="true" />
        {lab.map((p) => {
          const Icon = p.icon
          return (
            <button
              key={p.id}
              className={'crystal' + (pick === p.id ? ' on' : '')}
              style={{ '--hue': p.hue } as CSSProperties}
              aria-pressed={pick === p.id}
              onClick={() => setPick(p.id)}
              onFocus={() => setPaused(true)}
            >
              <span className="gem" aria-hidden="true">
                <Icon />
              </span>
              <span className="name">{p.name}</span>
            </button>
          )
        })}
      </div>
      <div ref={card}>{item && <Card item={item} go={go} />}</div>
    </div>
  )
}
