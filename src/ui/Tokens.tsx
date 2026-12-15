import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { productAt } from '../content/products'

/** Spinning 3D logos beside the robot. Each one opens a product card. */
export default function Tokens({ level, open }: { level: number; open: (id: string) => void }) {
  return (
    <div className="tokens" key={level}>
      {productAt(level).map(({ id, name, kind, icon: Icon, hue }, i) => (
        <button
          key={id}
          className="token"
          style={{ '--hue': hue, '--i': i } as CSSProperties}
          onClick={() => open(id)}
          aria-label={'Open ' + name + ': ' + kind.toLowerCase() + ' and project summary'}
        >
          <span className="coin" aria-hidden="true">
            {[...Array(6)].map((_, n) => (
              <span key={n} className="rim" style={{ '--n': n } as CSSProperties} />
            ))}
            <span className="face front">
              <Icon />
            </span>
            <span className="face back">
              <Icon />
            </span>
          </span>
          <span className="tag">
            <b>{name}</b>
            <small>
              {kind} <ArrowUpRight size={13} />
            </small>
          </span>
        </button>
      ))}
    </div>
  )
}
