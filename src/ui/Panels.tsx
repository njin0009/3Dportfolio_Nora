import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react'
import { profile, type Story } from '../content/portfolio'
import { chapters, islands } from '../content/journey'
import { sceneBubbles } from '../content/products'
import Passport from './Passport'
import { stops } from './Stops'
import Lab, { OutputRow, StarGrid } from './Lab'
import { Certificates, Interests, Plan, Resume } from './Sections'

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
  close: () => void
  open: (view: Panel) => void
  go: (index: number) => void
}
export const number = (n: number) => String(n).padStart(2, '0')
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
      <p>I turn messy problems into decisions people can stand behind.</p>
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
export default function Panels({ panel, level, close, open, go }: Props) {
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
      className={panel}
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
          <button className="close" onClick={close} aria-label="Close">
            <X size={22} />
          </button>
        </div>
        {panel === 'contact' && <Contact />}
        {panel === 'certificates' && <Certificates />}
        {panel === 'interests' && <Interests />}
        {panel === 'plan' && <Plan open={open} />}
        {panel === 'resume' && <Resume go={go} />}
        {panel === 'about' && (
          <>
            <PlayerCard />
            <button className="primary" onClick={() => open('contact')}>
              Say hi <ArrowRight />
            </button>
          </>
        )}
        {panel === 'map' && (
          <>
            <p className="minor">Career map · China → Sweden → Australia</p>
            <h2>Pick a stop</h2>
            <div className="tiles">
              {islands.map(({ name }, i) => (
                <button key={name} className={level === i ? 'here' : ''} onClick={() => go(i)}>
                  <img src={'./images/stage-' + i + '.webp'} alt="" />
                  <span>
                    {number(i)} · {stops[i].name} · {stops[i].where}
                  </span>
                  <b>{stops[i].title}</b>
                </button>
              ))}
            </div>
          </>
        )}
        {panel === 'projects' && <Lab go={go} />}
        {panel === 'story' && chapters[level - 1] && (
          <>
            <Detail story={chapters[level - 1].story} />
            <p className="bridge">{chapters[level - 1].bridge}</p>
            <button
              className="primary"
              onClick={() => (level === 5 ? open('plan') : go(level + 1))}
            >
              {level === 5 ? 'Chapter 06: loading' : 'Next chapter'}
              <ArrowRight />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
