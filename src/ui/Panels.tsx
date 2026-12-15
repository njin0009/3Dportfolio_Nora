import { useEffect, useRef, useState, type MutableRefObject } from 'react'
import { ArrowLeft, Download, Mail, X } from 'lucide-react'
import { RESUME } from '../content/portfolio'
import { journalPanels, spreadFor, spreads } from '../content/journal'
import Journal from './Journal'
import Discs from './Discs'
import Track from './Track'
import { Resume } from './Sections'

/** Profile, side quests, badges, the chapters, the future and contact share one journal. */
function JournalPanel({
  panel,
  level,
  go,
  close,
  closeRef,
}: Pick<Props, 'panel' | 'level' | 'go' | 'close'> & {
  closeRef: MutableRefObject<(() => void) | null>
}) {
  const [at, setAt] = useState(() => spreadFor(panel, level))
  const [jump, setJump] = useState({ to: at })
  useEffect(() => setJump({ to: spreadFor(panel, level) }), [panel, level])
  return (
    <Journal
      className="book"
      spreads={spreads}
      title="Nora’s journal"
      meta={spreads[at].label + ' · ' + (at + 1) + ' / ' + spreads.length + ' · tap a note'}
      height="var(--book-h)"
      initialIndex={at}
      jump={jump}
      onIndexChange={setAt}
      onClose={close}
      closeRef={closeRef}
      onPlay={(stop) => {
        closeRef.current = null
        go(stop)
      }}
      extras={
        <>
          <a
            className="jsc-btn"
            href={RESUME}
            download
            aria-label="Download résumé (PDF)"
            title="Résumé PDF"
          >
            <Download />
          </a>
          <button
            type="button"
            className="jsc-btn"
            aria-label="Say hi"
            title="Say hi"
            onClick={() => setJump({ to: spreads.length - 1 })}
          >
            <Mail />
          </button>
        </>
      }
    />
  )
}

export type Panel =
  | 'contact'
  | 'about'
  | 'projects'
  | 'map'
  | 'story'
  | 'certificates'
  | 'interests'
  | 'plan'
  | 'resume'
type Props = {
  panel: Panel
  level: number
  visited: number[]
  order: number[]
  close: () => void
  open: (view: Panel) => void
  go: (index: number) => void
}
export const number = (n: number) => String(n).padStart(2, '0')
export { RESUME } from '../content/portfolio'

export default function Panels({ panel, level, visited, order, close, go }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const book = useRef<(() => void) | null>(null)
  const journal = journalPanels.includes(panel)
  // The journal shuts its cover first, then closes the panel.
  const shut = () => (journal && book.current ? book.current() : close())
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    dialog.current?.scrollTo(0, 0)
    dialog.current?.focus()
  }, [panel])
  return (
    <dialog
      ref={dialog}
      aria-label={panel}
      className={panel + (journal ? ' journal' : '')}
      onCancel={(e) => {
        e.preventDefault()
        shut()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) shut()
      }}
    >
      <div className="sheet">
        {!journal && (
          <div className="sheetbar">
            <button className="back" onClick={close}>
              <ArrowLeft size={17} /> Back
            </button>
            <a className="get-cv" href={RESUME} download>
              <Download size={16} /> Résumé PDF
            </a>
            <button className="close" onClick={close} aria-label="Close">
              <X size={22} />
            </button>
          </div>
        )}
        {journal && (
          <JournalPanel panel={panel} level={level} go={go} close={close} closeRef={book} />
        )}
        {panel === 'resume' && <Resume go={go} />}
        {panel === 'map' && <Track level={level} visited={visited} order={order} go={go} />}
        {panel === 'projects' && <Discs go={go} />}
      </div>
    </dialog>
  )
}
