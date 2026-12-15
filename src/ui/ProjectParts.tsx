/** Shared pieces for project details: the STAR grid and a row of output bubbles. */
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { output } from '../content/products'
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
