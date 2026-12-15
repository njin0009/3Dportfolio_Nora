import StarMap from './StarMap'
import { stops } from './Stops'
import './cosmos.css'

export default function Cosmos({ level }: { level: number }) {
  return (
    <div className="cosmos" aria-hidden="true">
      {stops.map((item, i) => (
        <picture key={item.name} className={i === level ? 'active' : ''}>
          <source
            media="(max-aspect-ratio:10/11), (max-width:730px) and (orientation:portrait)"
            srcSet={'./images/sky-mobile-' + i + '.webp'}
          />
          <img
            src={'./images/sky-' + i + '.webp'}
            alt=""
            fetchPriority={i === 0 ? 'high' : 'auto'}
          />
        </picture>
      ))}
      <StarMap />
    </div>
  )
}
