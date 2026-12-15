import { useEffect, useRef, useState, type ReactNode } from 'react'
import { stops } from './Stops'
import type { setup } from '../scene/world'

export default function Island({
  level,
  answered,
  children,
}: {
  level: number
  answered: boolean
  children?: ReactNode
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const world = useRef<ReturnType<typeof setup> | null>(null)
  const latest = useRef({ level, answered })
  const [rendered, setRendered] = useState<number | 'flat' | null>(null)
  useEffect(() => {
    latest.current = { level, answered }
    world.current?.show(level, answered)
  }, [level, answered])
  useEffect(() => {
    const el = canvas.current!
    // Decode the six stills ahead of the first navigation, even when hidden.
    for (const img of el.parentElement!.querySelectorAll('img')) void img.decode().catch(() => {})
    let cancelled = false
    const lost = () => {
      if (cancelled) return
      world.current?.dispose()
      world.current = null
      setRendered('flat')
    }
    el.addEventListener('webglcontextlost', lost)
    import('../scene/world')
      .then(({ setup }) => {
        if (cancelled) return
        const { level, answered } = latest.current
        world.current = setup(el, level, setRendered)
        world.current.show(level, answered)
      })
      .catch(lost)
    return () => {
      cancelled = true
      el.removeEventListener('webglcontextlost', lost)
      world.current?.dispose()
    }
  }, [])
  return (
    <div
      className={
        'island ' + (rendered === 'flat' ? 'flat' : rendered === level ? 'ready' : 'changing')
      }
    >
      {stops.map((stop, i) => (
        <img
          key={stop.name}
          className={i === level ? 'incoming' : ''}
          src={'./images/stage-' + i + '.webp'}
          alt={rendered === 'flat' && level === i ? stop.scene : ''}
          draggable="false"
        />
      ))}
      <canvas ref={canvas} aria-label={stops[level].scene + ' Drag horizontally to rotate.'} />
      {children}
    </div>
  )
}
