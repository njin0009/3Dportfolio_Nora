import { MapPin } from 'lucide-react'
import type { Post } from '../content/journey'

/** Where I was, my exact title and the dates. Stays on screen for the whole chapter. */
export default function Passport({ where, roles }: { where: string; roles: Post[] }) {
  return (
    <div className="passport">
      <span className="where">
        <MapPin size={15} aria-hidden="true" />
        {where}
      </span>
      {roles.map(([title, org, when]) => (
        <div className="post" key={title + org}>
          <b>{title}</b>
          <small>
            {org} · {when}
          </small>
        </div>
      ))}
    </div>
  )
}
