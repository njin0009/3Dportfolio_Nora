import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { sceneBubbles, type Bubble } from '../content/products'

/** Spots around the stage, as percentages of the scene box. */
const slots = [
  [14, 15],
  [86, 13],
  [12, 52],
  [88, 50],
  [50, 11],
  [78, 87],
]

export function BubbleFace({ icon: Icon }: Pick<Bubble, 'icon'>) {
  return (
    <span className="orb" aria-hidden="true">
      <Icon />
    </span>
  )
}

/** Floating bubbles beside the robot. A link opens the live output; the rest open a page here. */
export default function Bubbles({ level, open }: { level: number; open: (panel: string) => void }) {
  return (
    <div className="bubbles" key={level}>
      {sceneBubbles[level].map((b, i) => {
        const style = {
          '--hue': b.hue,
          '--i': i,
          left: slots[i][0] + '%',
          top: slots[i][1] + '%',
        } as CSSProperties
        const label = (
          <>
            <BubbleFace icon={b.icon} />
            <span className="tag">
              <b>{b.name}</b>
              <small>
                {b.kind}
                {b.url && <ArrowUpRight size={12} />}
              </small>
            </span>
          </>
        )
        return b.url ? (
          <a
            key={b.id}
            className="bubble"
            style={style}
            href={b.url}
            target="_blank"
            rel="noreferrer"
            aria-label={'Open ' + b.name + ', ' + b.kind.toLowerCase() + ', in a new tab'}
          >
            {label}
          </a>
        ) : (
          <button key={b.id} className="bubble" style={style} onClick={() => open(b.panel!)}>
            {label}
          </button>
        )
      })}
    </div>
  )
}
