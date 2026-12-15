import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  RotateCcw,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Hand,
  Menu,
  Rocket,
  Sparkles,
  Mail,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import '@fontsource-variable/outfit'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/caveat'
import { islands, chapters } from './content/journey'
import Island from './ui/Island'
import { stops, StopIcon } from './ui/Stops'
import Cosmos from './ui/Cosmos'
import Passport from './ui/Passport'
import Bubbles from './ui/Bubbles'
import { sceneBubbles } from './content/products'
import Panels, { number, type Panel } from './ui/Panels'
import { chime, sound, scoreChapter, soften } from './sound'
import './style.css'
import './panels.css'

const total = islands.length
let wheelLock = 0
/** The About scene is the last stop on the track; the chapters come before it. */
const ABOUT = total - 1
const sections: [Panel | 'about-scene', string][] = [
  ['map', 'Journey'],
  ['projects', 'Projects'],
  ['about-scene', 'About'],
  ['resume', 'Résumé'],
]
function App() {
  const [level, setLevel] = useState(0),
    [panel, setPanel] = useState<Panel | null>(null)
  const [audio, setAudio] = useState(false),
    [menu, setMenu] = useState(false)
  const [choice, setChoice] = useState<number | null>(null)
  const [visited, setVisited] = useState<number[]>([0])
  const home = level === 0,
    about = level === ABOUT,
    chapter = home || about ? null : chapters[level - 1],
    here = islands[level]
  useEffect(() => soften(panel !== null), [panel])
  function open(view: Panel) {
    setMenu(false)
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
    const next = (index + total) % total
    setLevel(next)
    setVisited((v) => (v.includes(next) ? v : [...v, next]))
    setChoice(null)
    scoreChapter(next)
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (panel || e.altKey || e.metaKey || e.ctrlKey || e.repeat) return
      if (e.key === 'Escape') setMenu(false)
      if (e.key === 'ArrowRight') go(level + 1)
      if (e.key === 'ArrowLeft') go(level - 1)
      if (e.key.toLowerCase() === 'm') open('map')
      if (e.key.toLowerCase() === 'r') open('resume')
    }
    // Scrolling over the island travels one stop, like the track does.
    const wheel = (e: WheelEvent) => {
      if (panel || menu || !(e.target instanceof Element) || !e.target.closest('.island')) return
      const now = performance.now()
      if (now < wheelLock || Math.abs(e.deltaY) < 18) return
      wheelLock = now + 800
      go(level + (e.deltaY > 0 ? 1 : -1))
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
        <button className="logo" onClick={() => go(0)}>
          <img src="./orbit.svg" alt="" />
          Nora Jin
        </button>
        <nav className={menu ? 'show' : ''} aria-label="Sections">
          {sections.map(([view, label]) => {
            const on =
              view === 'about-scene' ? !panel && about : (panel ?? 'map') === view && !about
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
        className={'intro ' + (home ? '' : 'chapter')}
        key={'text' + level}
        aria-live="polite"
      >
        {chapter && (
          <button
            className="universe-back"
            onClick={() => (choice !== null ? setChoice(null) : go(Math.max(0, level - 1)))}
          >
            <ChevronLeft size={17} />{' '}
            {choice !== null ? 'Back to decision' : level === 1 ? 'Back home' : 'Previous chapter'}
          </button>
        )}
        {home ? (
          <div className="hello">Hi, I’m</div>
        ) : about ? (
          <div className="eyebrow">
            About <span /> Player profile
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
        <p key={choice} className={choice === null ? '' : 'answer'}>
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
            <li>
              <b>2</b> certificates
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
            <button className="primary" onClick={() => go(1)}>
              <Play strokeWidth={2.5} size={18} fill="currentColor" />
              Start the journey
            </button>
            <button className="glass" onClick={() => open('resume')}>
              <FileText size={19} />
              Résumé view
            </button>
            <button className="glass" onClick={() => open('projects')}>
              <Sparkles size={19} />
              Projects
            </button>
          </div>
        ) : !chapter ? (
          <div className="actions">
            <button className="primary" onClick={() => open('contact')}>
              <Mail size={19} />
              Say hi
            </button>
            <button className="glass" onClick={() => open('plan')}>
              <Rocket size={19} />
              Future
            </button>
          </div>
        ) : choice === null ? (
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
            <button
              className="glass"
              onClick={() => (level === ABOUT - 1 ? open('plan') : go(level + 1))}
            >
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
      </Island>
      <div className="guide">
        <Hand size={17} />{' '}
        {sceneBubbles[level].some((b) => b.url)
          ? 'Tap a bubble to open what I shipped'
          : 'Tap a bubble · drag to rotate'}
      </div>
      <footer>
        <div className="stepper">
          <button onClick={() => go(level - 1)} aria-label="Previous chapter" className="round">
            <ChevronLeft />
          </button>
          <button className="location" onClick={() => open('map')} aria-label="Open career map">
            <i key={level}>
              <StopIcon level={level} />
            </i>
            <b>
              <span>
                {number(level)} · {stops[level].name} · {stops[level].where}
              </span>
              {stops[level].title}
            </b>
          </button>
          <button onClick={() => go(level + 1)} aria-label="Next chapter" className="round">
            <ChevronRight />
          </button>
        </div>
        <div className="progress" aria-label="Journey stops">
          {islands.map((isle, i) => (
            <span key={isle.name} className="slot">
              {i === ABOUT && <i className="gap" aria-hidden="true" />}
              <button
                title={stops[i].name + ' · ' + stops[i].work}
                aria-label={'Go to ' + isle.name}
                className={(i === level ? 'current' : '') + (visited.includes(i) ? ' seen' : '')}
                aria-current={i === level ? 'step' : undefined}
                onClick={() => go(i)}
              >
                <StopIcon level={i} />
              </button>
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
          open={open}
          go={go}
          close={() => setPanel(null)}
        />
      )}
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
