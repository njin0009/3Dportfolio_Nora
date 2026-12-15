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
  Star,
  X,
} from 'lucide-react'
import { profile, projects, type Story } from '../content/portfolio'

import { chapters, islands } from '../content/journey'
import { stops } from './Stops'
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

function PersonalJourney() {
  const [stop, setStop] = useState(0)
  const stops = [
    [
      'China · The evidence keeper',
      'I studied economics and finance, reconciled accounts at Dongfeng Motor, and helped archive over 100 financial documents. Later, I brought that attention to detail to Volvo infotainment testing and Python automation at iSoftStone.',
      'v1.jpg',
    ],
    [
      'China ↔ Sweden · The bridge builder',
      'At ECARX, I helped engineering and customer teams agree on release criteria for Polestar. I learned to translate the same technical evidence into decisions different people could make together.',
      'v3.jpg',
    ],
    [
      'Melbourne · The curious builder',
      'I studied IT at Monash and collaborated with FutureLab teammates in Australia, Malaysia and the UK. After market research at HelloRide, I led delivery and wrote code for PathwayIQ.',
      'pathwayiq.png',
    ],
    [
      'Symphony3 · The next question',
      'I designed AI workflows for council websites. From financial records to software releases, I keep returning to one question: what evidence helps people make a decision with confidence?',
      'v4-1.jpg',
    ],
  ]
  return (
    <>
      <p className="minor">Personal constellation</p>
      <h2>Every move left a star.</h2>
      <p>Follow my path from finance to testing, product and engineering.</p>
      <div className="flight-path">
        {stops.map(([title], i) => (
          <button
            key={title}
            className={stop === i ? 'active' : ''}
            aria-label={title}
            aria-current={stop === i ? 'step' : undefined}
            onClick={() => setStop(i)}
          >
            <Star size={18} />
            <small>{number(i + 1)}</small>
          </button>
        ))}
      </div>
      <section className="memory-card" key={stop}>
        <img className="cover" src={art(stops[stop][2])} alt={stops[stop][0]} />
        <h3>{stops[stop][0]}</h3>
        <p>{stops[stop][1]}</p>
        <button className="primary" onClick={() => setStop((stop + 1) % stops.length)}>
          {stop === stops.length - 1 ? 'Travel again' : 'Follow my next move'}
          <ArrowRight size={18} />
        </button>
      </section>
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
  const [step, setStep] = useState(0)
  const [found, setFound] = useState<number[]>([])
  const [choice, setChoice] = useState<number | null>(null)
  const chapter = chapters.find(
    (c) =>
      c.story.title === story.title ||
      c.name === story.title ||
      (story.title === 'Council migration' && c.name === 'Symphony3'),
  )
  return (
    <>
      <img className="cover" alt={story.title} src={art(story.image)} />
      <p className="minor">{story.role}</p>
      <h2>{story.title}</h2>
      <p className="lead">{story.intro}</p>
      <div className="tags">
        {story.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
      {chapter && (
        <section className="decision-console">
          <p className="minor">Your turn at the controls</p>
          <h3>{chapter.intro}</h3>
          <div className="mission-options">
            {chapter.choices.map(([label], i) => (
              <button key={label} aria-pressed={choice === i} onClick={() => setChoice(i)}>
                <span>{i ? 'B' : 'A'}</span>
                {label}
              </button>
            ))}
          </div>
          {choice !== null && (
            <p role="status" className="transmission">
              {chapter.choices[choice][1]}
            </p>
          )}
        </section>
      )}
      <p className="minor">
        Flight recorder · {found.length} / {story.sections.length} memories recovered
      </p>
      <div className="flight-path">
        {story.sections.map(([title], i) => (
          <button
            key={title}
            className={step === i ? 'active' : ''}
            aria-label={title}
            aria-current={step === i ? 'step' : undefined}
            onClick={() => setStep(i)}
          >
            {found.includes(i) ? <Check size={18} /> : number(i + 1)}
            <small>{title}</small>
          </button>
        ))}
      </div>
      {story.sections.map(
        ([title, copy], i) =>
          step === i && (
            <section className="memory-card" key={title}>
              {i === 1 && story === chapters[0].story && (
                <img className="inline" alt="Testing an infotainment system" src={art('v2.jpg')} />
              )}
              <h3>{title}</h3>
              {found.includes(i) ? (
                <>
                  <p className="transmission">{copy}</p>
                  <button
                    className="primary"
                    onClick={() => setStep((step + 1) % story.sections.length)}
                  >
                    {step === story.sections.length - 1
                      ? 'Revisit the signals'
                      : 'Follow the next signal'}
                    <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <>
                  <p>
                    A moment from behind the scenes. Open the recorder to discover what happened.
                  </p>
                  <button className="primary" onClick={() => setFound([...found, i])}>
                    <Star size={18} /> Recover memory
                  </button>
                </>
              )}
            </section>
          ),
      )}
      {found.length === story.sections.length && (
        <p role="status" className="transmission">
          ✦ Case file complete. Every decision leaves something to learn.
        </p>
      )}
      <div className="links">
        {story.links?.map(([label, url]) => (
          <a key={url} target="_blank" rel="noreferrer" href={url}>
            {label}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </>
  )
}
export default function Panels({ panel, level, close, open, go }: Props) {
  const [project, setProject] = useState<Story | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    dialog.current?.scrollTo(0, 0)
    dialog.current?.focus()
  }, [panel, project])
  return (
    <dialog
      ref={dialog}
      aria-label={project?.title || panel}
      className={panel}
      onCancel={(e) => {
        e.preventDefault()
        project ? setProject(null) : close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <div className="sheet">
        <div className="sheetbar">
          <button className="back" onClick={() => (project ? setProject(null) : close())}>
            <ArrowLeft size={17} /> {project ? 'Projects' : 'Back to journey'}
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
            <PersonalJourney />
            <button className="primary" onClick={() => open('contact')}>
              Send a signal <ArrowRight />
            </button>
          </>
        )}
        {panel === 'map' && (
          <>
            <p className="minor">Career map · Six stops</p>
            <h2>How I became a builder</h2>
            <p>Start at my first desk or jump to a decision I faced along the way.</p>
            <div className="tiles">
              {islands.map(({ name }, i) => (
                <button key={name} className={level === i ? 'here' : ''} onClick={() => go(i)}>
                  <img src={'./images/stage-' + i + '.webp'} alt="" />
                  <span>
                    {number(i)} · {stops[i].name}
                  </span>
                  <b>{stops[i].work}</b>
                </button>
              ))}
            </div>
          </>
        )}
        {panel === 'projects' &&
          (project ? (
            <Detail key={project.title} story={project} />
          ) : (
            <>
              <p className="minor">Portfolio</p>
              <h2>Choose your mission</h2>
              <p>
                Enter a case file. Make a call, recover the memories, and discover what I learned.
              </p>
              <div className="projectList">
                {projects.map((item) => (
                  <button key={item.title} onClick={() => setProject(item)}>
                    <img src={art(item.image)} alt="" />
                    <span>
                      <b>{item.title}</b>
                      <small>{item.skills.slice(0, 3).join(' · ')}</small>
                    </span>
                    <ArrowRight />
                  </button>
                ))}
              </div>
            </>
          ))}
        {panel === 'story' && level > 0 && (
          <>
            <Detail story={chapters[level - 1].story} />
            <p className="bridge">{chapters[level - 1].bridge}</p>
            <button
              className="primary"
              onClick={() => (level === 5 ? open('contact') : go(level + 1))}
            >
              {level === 5 ? 'Get in touch' : 'Next chapter'}
              <ArrowRight />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
