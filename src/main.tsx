import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  RotateCcw,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Hand,
  Menu,
  Rocket,
  Sparkles,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import '@fontsource-variable/outfit'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/caveat'
import { islands, chapters } from './content/journey'
import { tipsFor } from './content/tips'
import Island from './ui/Island'
import { stops, StopIcon } from './ui/Stops'
import Cosmos from './ui/Cosmos'
import Passport from './ui/Passport'
import Bubbles from './ui/Bubbles'
import Panels, { number, RESUME, type Panel } from './ui/Panels'
import { chime, sound, scoreChapter, soften } from './sound'
import './style.css'
import './panels.css'

const total = islands.length
let wheelLock = 0
/** The About studio is the cover. It is stored last but shown first on the track. */
const ABOUT = total - 1
const order = [ABOUT, ...islands.slice(0, ABOUT).map((_, i) => i)]
const sections: [Panel | 'about-scene', string][] = [
  ['about-scene', 'About'],
  ['map', 'Journey'],
  ['projects', 'Projects'],
  ['resume', 'Résumé'],
]
function App() {
  const [level, setLevel] = useState(ABOUT),
    [panel, setPanel] = useState<Panel | null>(null)
  const [audio, setAudio] = useState(false),
    [menu, setMenu] = useState(false)
  const [choice, setChoice] = useState<number | null>(null)
  const [visited, setVisited] = useState<number[]>([ABOUT])
  const [tip, setTip] = useState<number | null>(null)
  const home = level === ABOUT,
    first = level === 0,
    chapter = home || first ? null : chapters[level - 1],
    here = islands[level],
    tips = tipsFor(level)
  useEffect(() => soften(panel !== null), [panel])
  function open(view: Panel) {
    setMenu(false)
    setTip(null)
    setPanel(view)
    chime()
  }
  function visit(target: string) {
    if (target === 'about-scene') go(ABOUT)
    else open(target as Panel)
  }
  function go(index: number) {
    setMenu(false)
    setPanel(null)
    setTip(null)
    const next = (index + total) % total
    setLevel(next)
    setVisited((v) => (v.includes(next) ? v : [...v, next]))
    setChoice(null)
    scoreChapter(next)
  }
  /** Move along the track in viewing order: cover, the stops, then the future. */
  function step(dir: number) {
    const at = order.indexOf(level) + dir
    if (at >= order.length) open('plan')
    else if (at >= 0) go(order[at])
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (panel || e.altKey || e.metaKey || e.ctrlKey || e.repeat) return
      if (e.key === 'Escape') {
        setMenu(false)
        setTip(null)
      }
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key.toLowerCase() === 'm') open('map')
      if (e.key.toLowerCase() === 'r') open('resume')
    }
    // Scrolling over the island travels one stop, like the track does.
    const wheel = (e: WheelEvent) => {
      if (panel || menu || !(e.target instanceof Element) || !e.target.closest('.island')) return
      const now = performance.now()
      if (now < wheelLock || Math.abs(e.deltaY) < 18) return
      wheelLock = now + 800
      step(e.deltaY > 0 ? 1 : -1)
    }
    window.addEventListener('keydown', key)
    window.addEventListener('wheel', wheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', key)
      window.removeEventListener('wheel', wheel)
    }
  }, [level, panel, menu])
  return (
    <main className={'level' + level}>
      <Cosmos level={level} />
      <header>
        <button className="logo" onClick={() => go(ABOUT)}>
          <img src="./orbit.svg" alt="" />
          Nora Jin
        </button>
        <nav className={menu ? 'show' : ''} aria-label="Sections">
          {sections.map(([view, label]) => {
            const on = view === 'about-scene' ? !panel && home : (panel ?? 'map') === view && !home
            return (
              <button
                key={view}
                className={on ? 'selected' : ''}
                aria-current={on ? 'page' : undefined}
                onClick={() => visit(view)}
              >
                {label}
              </button>
            )
          })}
        </nav>
        <div className="tools">
          <button
            className="circle soundToggle"
            title={audio ? 'Mute sound' : 'Enable sound'}
            aria-label={audio ? 'Mute sound' : 'Enable sound'}
            aria-pressed={audio}
            onClick={() => {
              sound(!audio, level)
              setAudio(!audio)
            }}
          >
            {audio ? <Volume2 /> : <VolumeX />}
          </button>
          <a
            className="circle download"
            href={RESUME}
            download
            title="Download résumé (PDF)"
            aria-label="Download résumé (PDF)"
          >
            <Download />
          </a>
          <button className="contactBtn" onClick={() => open('contact')}>
            Contact <ArrowUpRight size={19} />
          </button>
          <button
            aria-expanded={menu}
            className="menu circle"
            onClick={() => setMenu(!menu)}
            aria-label="Navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <section
        className={'intro ' + (home ? 'cover' : 'chapter')}
        key={'text' + level}
        aria-live="polite"
      >
        {!home && (
          <button
            className="universe-back"
            onClick={() => (choice !== null ? setChoice(null) : step(-1))}
          >
            <ChevronLeft size={17} />{' '}
            {choice !== null ? 'Back to decision' : first ? 'Back to cover' : 'Previous stop'}
          </button>
        )}
        {home ? (
          <div className="hello">Hi, I’m</div>
        ) : first ? (
          <div className="eyebrow">
            Stop {number(level)} <span /> {stops[level].skill}
          </div>
        ) : (
          chapter && (
            <>
              <div className="eyebrow">
                Chapter {number(level)} <span /> {stops[level].skill}
              </div>
              <Passport where={chapter.facts.where} roles={chapter.facts.roles} />
            </>
          )
        )}
        <h1>
          {here.title}
          {home && (
            <svg className="spark" viewBox="0 0 65 68" fill="#ffdb49" aria-hidden="true">
              <path d="M21 17Q23 38 42 41Q23 43 21 65Q19 44 0 41Q19 38 21 17M48 0Q49 14 62 16Q50 18 48 32Q46 18 34 16Q46 14 48 0" />
            </svg>
          )}
        </h1>
        {home && (
          <div className="identity">
            Business analyst who builds <span aria-hidden="true">✦</span> Melbourne
          </div>
        )}
        <p key={choice} className={home ? 'motto' : choice === null ? '' : 'answer'}>
          {choice === null || !chapter ? here.intro : chapter.choices[choice][1]}
        </p>
        {home && (
          <ul className="stats" aria-label="At a glance">
            <li>
              <b>3 yrs</b> experience
            </li>
            <li>
              <b>3</b> countries
            </li>
            <li>
              <b>3</b> languages
            </li>
          </ul>
        )}
        {chapter && choice !== null && (
          <p className="result">
            <b>Result</b> {chapter.facts.result}
          </p>
        )}
        {home ? (
          <div className="actions">
            <button className="primary" onClick={() => go(0)}>
              <Play strokeWidth={2.5} size={18} fill="currentColor" />
              Start the journey
            </button>
            <button className="glass" onClick={() => open('projects')}>
              <Sparkles size={19} />
              Projects
            </button>
            <button className="glass cv-btn" onClick={() => open('resume')}>
              <FileText size={19} />
              Résumé
            </button>
          </div>
        ) : first ? (
          <div className="actions">
            <button className="primary" onClick={() => step(1)}>
              Next stop <ArrowRight size={17} />
            </button>
          </div>
        ) : !chapter ? null : choice === null ? (
          <div className="actions choices">
            {chapter.choices.map(([label], i) => (
              <button
                className="glass"
                key={label}
                onClick={() => {
                  setChoice(i)
                  chime()
                }}
              >
                <span>{i ? 'B' : 'A'}</span>
                {label}
              </button>
            ))}
          </div>
        ) : (
          <div className="actions revealed">
            <button className="primary" onClick={() => open('story')}>
              Enter the story <ArrowUpRight size={18} />
            </button>
            <button className="glass" onClick={() => step(1)}>
              {level === ABOUT - 1 ? 'Chapter 06: loading' : 'Next chapter'}
              <ArrowRight size={17} />
            </button>
            <button
              className="again"
              title="Try the other choice"
              aria-label="Try the other choice"
              onClick={() => setChoice(null)}
            >
              <RotateCcw size={17} />
            </button>
          </div>
        )}
      </section>
      <Island level={level} answered={choice !== null}>
        <Bubbles level={level} open={visit} />
        <button
          className={'npc' + (tip === null ? '' : ' talking')}
          aria-label="Tips for this page"
          onClick={() => {
            setTip(tip === null ? 0 : (tip + 1) % tips.length)
            chime()
          }}
        >
          {tip === null && <span className="ping">Tap me</span>}
        </button>
        {tip !== null && (
          <div className="speech" role="status" key={tip}>
            <p>{tips[tip]}</p>
            <div>
              <small>
                Tip {tip + 1}/{tips.length}
              </small>
              <button onClick={() => setTip((tip + 1) % tips.length)}>Next tip</button>
              <button className="x" aria-label="Close tips" onClick={() => setTip(null)}>
                <X size={15} />
              </button>
            </div>
          </div>
        )}
      </Island>
      <div className="guide">
        <Hand size={17} /> Tap me for tips · drag to rotate
      </div>
      <footer>
        <div className="stepper">
          <button onClick={() => step(-1)} aria-label="Previous stop" className="round">
            <ChevronLeft />
          </button>
          <button className="location" onClick={() => open('map')} aria-label="Open career map">
            <i key={level}>
              <StopIcon level={level} />
            </i>
            <b>
              <span>
                {home ? 'Cover' : number(level)} · {stops[level].name} · {stops[level].where}
              </span>
              {stops[level].title}
            </b>
          </button>
          <button onClick={() => step(1)} aria-label="Next stop" className="round">
            <ChevronRight />
          </button>
        </div>
        <div className="progress" aria-label="Journey stops">
          {order.map((i) => (
            <span key={islands[i].name} className="slot">
              <button
                title={stops[i].name + ' · ' + stops[i].work}
                aria-label={'Go to ' + stops[i].name}
                className={(i === level ? 'current' : '') + (visited.includes(i) ? ' seen' : '')}
                aria-current={i === level ? 'step' : undefined}
                onClick={() => go(i)}
              >
                <StopIcon level={i} />
              </button>
              {i === ABOUT && <i className="gap" aria-hidden="true" />}
            </span>
          ))}
          <button
            title="Future · chapter 06 loading"
            aria-label="Future · chapter 06 loading"
            className={'extra next' + (panel === 'plan' ? ' current' : '')}
            onClick={() => open('plan')}
          >
            <Rocket />
          </button>
        </div>
      </footer>
      {panel && (
        <Panels
          panel={panel}
          level={level}
          visited={visited}
          order={order}
          open={open}
          go={go}
          close={() => setPanel(null)}
        />
      )}
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
