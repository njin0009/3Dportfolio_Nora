import { useEffect, useRef, useState, type CSSProperties } from 'react'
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

import { chapters, islands, type Star as StarSummary } from '../content/journey'
import { products, productAt, type Product } from '../content/products'
import Passport from './Passport'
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
  | 'product'
type Props = {
  panel: Panel
  level: number
  product: string | null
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
      <p>
        I like the moment when a messy problem turns into a decision people can stand behind. The
        quick facts:
      </p>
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
const starLabels = [
  ['situation', 'S', 'Situation'],
  ['task', 'T', 'Task'],
  ['action', 'A', 'Action'],
  ['result', 'R', 'Result'],
] as const

function StarGrid({ star }: { star: StarSummary }) {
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

function ProductCallout({ item, onOpen }: { item: Product; onOpen?: () => void }) {
  const Icon = item.icon
  return (
    <section className="ship" style={{ '--hue': item.hue } as CSSProperties}>
      <i aria-hidden="true">
        <Icon />
      </i>
      <span>
        <small>{item.kind} · what I shipped</small>
        <b>{item.name}</b>
      </span>
      <a className="primary" href={item.live[1]} target="_blank" rel="noreferrer">
        {item.live[0]} <ArrowUpRight size={18} />
      </a>
      {onOpen && (
        <button className="glass" onClick={onOpen}>
          STAR card
        </button>
      )}
    </section>
  )
}

function ProductCard({ item, story }: { item: Product; story?: () => void }) {
  const Icon = item.icon
  return (
    <div className="product" style={{ '--hue': item.hue } as CSSProperties}>
      <div className="product-head">
        <i aria-hidden="true">
          <Icon />
        </i>
        <span>
          <p className="minor">{item.kind}</p>
          <h2>{item.name}</h2>
        </span>
      </div>
      <p className="post-line">
        <b>{item.role}</b> · {item.when}
        <br />
        <MapPin size={15} aria-hidden="true" /> {item.place}
      </p>
      <a className="primary go-live" href={item.live[1]} target="_blank" rel="noreferrer">
        {item.live[0]} <ArrowUpRight size={20} />
      </a>
      <StarGrid star={item.star} />
      {item.note && <p className="plain">{item.note}</p>}
      <div className="links">
        {item.more?.map(([label, url]) => (
          <a key={url} target="_blank" rel="noreferrer" href={url}>
            {label}
            <ArrowUpRight />
          </a>
        ))}
        {story && (
          <button className="story-link" onClick={story}>
            Read the full chapter <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  )
}

function Detail({ story, onProduct }: { story: Story; onProduct?: (id: string) => void }) {
  const index = chapters.findIndex(
    (c) =>
      c.story === story ||
      c.name === story.title ||
      (story.title === 'Council migration' && c.name === 'Symphony3'),
  )
  const chapter = chapters[index]
  const shipped = index >= 0 ? productAt(index + 1) : []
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
      {shipped.map((item) => (
        <ProductCallout
          key={item.id}
          item={item}
          onOpen={onProduct && (() => onProduct(item.id))}
        />
      ))}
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
      {!!story.links?.length && (
        <div className="links">
          {story.links.map(([label, url]) => (
            <a key={url} target="_blank" rel="noreferrer" href={url}>
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      )}
    </>
  )
}
export default function Panels({ panel, level, product: productId, close, open, go }: Props) {
  const [project, setProject] = useState<Story | null>(null)
  const [pick, setPick] = useState<string | null>(null)
  const item = products.find((p) => p.id === (panel === 'product' ? productId : pick))
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    dialog.current?.scrollTo(0, 0)
    dialog.current?.focus()
  }, [panel, project, pick])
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
          <button
            className="back"
            onClick={() =>
              panel === 'story' && pick ? setPick(null) : project ? setProject(null) : close()
            }
          >
            <ArrowLeft size={17} />{' '}
            {panel === 'story' && pick ? 'Chapter' : project ? 'Projects' : 'Back to journey'}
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
        {panel === 'product' && item && (
          <ProductCard
            item={item}
            story={level === item.level ? () => open('story') : () => go(item.level)}
          />
        )}
        {panel === 'about' && (
          <>
            <PlayerCard />
            <Interests />
            <PersonalJourney />
            <button className="primary" onClick={() => open('contact')}>
              Send a signal <ArrowRight />
            </button>
          </>
        )}
        {panel === 'map' && (
          <>
            <p className="minor">Career map · China → Sweden → Australia</p>
            <h2>How I became a builder</h2>
            <p>Start at my first desk or jump to a decision I faced along the way.</p>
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
        {panel === 'projects' &&
          (project ? (
            <Detail key={project.title} story={project} />
          ) : (
            <>
              <p className="minor">Portfolio</p>
              <h2>Things I’ve shipped</h2>
              <p>Each case file opens with the short version first, then the story behind it.</p>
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
        {panel === 'story' && level > 0 && pick && item && <ProductCard item={item} />}
        {panel === 'story' && level > 0 && !(pick && item) && (
          <>
            <Detail story={chapters[level - 1].story} onProduct={setPick} />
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
