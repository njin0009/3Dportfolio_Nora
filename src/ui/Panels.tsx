import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react'
import { profile, RESUME, type Story } from '../content/portfolio'
import { chapters, home } from '../content/journey'
import { journalPanels, spreadFor, spreads } from '../content/journal'
import Journal from './Journal'
import { sceneBubbles } from '../content/products'
import Passport from './Passport'
import { stops } from './Stops'
import { OutputRow, StarGrid } from './ProjectParts'
import Discs from './Discs'
import Track from './Track'
import { Certificates, Interests, Plan, Resume } from './Sections'

/** Profile, side quests, badges, the chapters, the future and contact share one journal. */
function JournalPanel({ panel, level, open, go }: Pick<Props, 'panel' | 'level' | 'open' | 'go'>) {
  const [at, setAt] = useState(() => spreadFor(panel, level))
  const [jump, setJump] = useState({ to: at })
  useEffect(() => setJump({ to: spreadFor(panel, level) }), [panel, level])
  const turn = (to: number) => setJump({ to })
  const stop = at - 3
  return (
    <>
      <Journal
        className="book"
        spreads={spreads}
        title="Nora’s journal"
        meta={spreads[at].label + ' · ' + (at + 1) + ' / ' + spreads.length}
        height="var(--book-h)"
        initialIndex={at}
        jump={jump}
        onIndexChange={setAt}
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
              onClick={() => turn(10)}
            >
              <Mail />
            </button>
          </>
        }
      />
      <div className="journal-page" key={at}>
        {at === 0 && (
          <>
            <PlayerCard />
            <button className="primary" onClick={() => turn(10)}>
              Say hi <ArrowRight />
            </button>
          </>
        )}
        {at === 1 && <Interests />}
        {at === 2 && <Certificates />}
        {at === 3 && (
          <>
            <p className="minor">
              Stop 00 · {home.name} · {home.setting}
            </p>
            <h2>{home.title}</h2>
            <p className="lead">{home.intro}</p>
            <button className="primary" onClick={() => go(0)}>
              <Play size={18} /> Play this stop
            </button>
          </>
        )}
        {stop >= 1 && stop <= 5 && (
          <>
            <Detail story={chapters[stop - 1].story} />
            <p className="bridge">{chapters[stop - 1].bridge}</p>
            <button className="primary" onClick={() => go(stop)}>
              <Play size={18} /> Play this chapter
            </button>
          </>
        )}
        {at === 9 && <Plan open={open} />}
        {at === 10 && <Contact />}
      </div>
    </>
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
const art = (img: string) => './images/' + img

const playerStats: [string, string][] = [
  ['Based in', 'Melbourne, Australia'],
  ['Worked in', 'China · Sweden (on site in Gothenburg) · Australia'],
  ['Languages', 'English · Mandarin · Japanese'],
  ['Experience', '3 years across testing, product and delivery'],
  [
    'Study',
    'Master of IT, Monash · Bachelor of Economics and Finance, Changchun Normal University',
  ],
  ['Next level', 'Business analyst or product owner, then technical product manager'],
]
function PlayerCard() {
  return (
    <>
      <p className="minor">Player profile</p>
      <h2>Hi, I’m Nora.</h2>
      <p>Learn it all, not know it all.</p>
      <dl className="player">
        {playerStats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
function Contact() {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(document.querySelector('#email')!)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
    }
  }
  return (
    <>
      <p className="minor">
        <MapPin size={17} />
        {profile.city}
      </p>
      <p className="minor">Communication station · Signal ready</p>
      <h2>Let’s cross orbits.</h2>
      <p>
        Have a project in mind, a question about my work, or a recommendation for my next adventure?
        I’d love to hear from you.
      </p>
      <div className="address">
        <a id="email" href={'mailto:' + profile.email}>
          <Mail />
          {profile.email}
        </a>
        <button className="copy" onClick={copy} aria-label="Copy email">
          {copied ? <Check /> : <Copy />}
          {copied ? 'Copied' : ''}
        </button>
      </div>
      <div className="links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin /> LinkedIn <ArrowUpRight />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github /> GitHub <ArrowUpRight />
        </a>
      </div>
    </>
  )
}
function Detail({ story }: { story: Story }) {
  const index = chapters.findIndex((c) => c.story === story)
  const chapter = chapters[index]
  const shipped = index >= 0 ? sceneBubbles[index + 1].filter((b) => b.url).map((b) => b.id) : []
  return (
    <>
      <img className="cover" alt={story.title} src={art(story.image)} />
      {chapter ? (
        <Passport where={chapter.facts.where} roles={chapter.facts.roles} />
      ) : (
        <p className="minor">{story.role}</p>
      )}
      <h2>{story.title}</h2>
      <p className="lead">{story.intro}</p>
      <OutputRow ids={shipped} />
      {chapter && (
        <>
          <h3 className="label">The short version</h3>
          <StarGrid star={chapter.star} />
        </>
      )}
      <h3 className="label">Behind the scenes</h3>
      <div className="scenes">
        {story.sections.map(([title, copy], i) => (
          <details key={title} open={i === 0}>
            <summary>
              <span>{number(i + 1)}</span>
              {title}
            </summary>
            {i === 1 && story === chapters[0].story && (
              <img className="inline" alt="Testing an infotainment system" src={art('v2.jpg')} />
            )}
            <p>{copy}</p>
          </details>
        ))}
      </div>
      <div className="tags">
        {story.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </>
  )
}
export default function Panels({ panel, level, visited, order, close, open, go }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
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
      className={panel + (journalPanels.includes(panel) ? ' journal' : '')}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="sheet">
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
        {journalPanels.includes(panel) && (
          <JournalPanel panel={panel} level={level} open={open} go={go} />
        )}
        {panel === 'resume' && <Resume go={go} />}
        {panel === 'map' && <Track level={level} visited={visited} order={order} go={go} />}
        {panel === 'projects' && <Discs go={go} />}
      </div>
    </dialog>
  )
}
