import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  RotateCcw,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Award,
  Hand,
  Menu,
  Rocket,
  Smile,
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
import Tokens from './ui/Tokens'
import { productAt } from './content/products'
import Panels, { number, type Panel } from './ui/Panels'
import { chime, sound, scoreChapter, soften } from './sound'
import './style.css'
import './panels.css'

const total = islands.length
const sections: [Panel, string][] = [
  ['map', 'Journey'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['certificates', 'Badges'],
  ['plan', 'Future'],
  ['resume', 'Résumé'],
]
/** Stops after the six chapters: what I hold, who I am, and the chapter still to write. */
const extras: [Panel, string, typeof Award][] = [
  ['certificates', 'Badges unlocked', Award],
  ['about', 'About me and side quests', Smile],
  ['plan', 'Chapter 06 · loading', Rocket],
]
function App() {
  const [level, setLevel] = useState(0),
    [panel, setPanel] = useState<Panel | null>(null)
  const [audio, setAudio] = useState(false),
    [menu, setMenu] = useState(false)
  const [choice, setChoice] = useState<number | null>(null),
    [product, setProduct] = useState<string | null>(null)
  const chapter = chapters[level - 1]
  const home = level === 0,
    here = islands[level]
  useEffect(() => soften(panel !== null), [panel])
  function open(view: Panel) {
    setMenu(false)
    setPanel(view)
    chime()
  }
  function show(id: string) {
    setProduct(id)
    open('product')
  }
  function go(index: number) {
    setMenu(false)
    setPanel(null)
    const next = (index + total) % total
    setLevel(next)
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
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [level, panel])
  return (
    <main className={'level' + level}>
      <Cosmos level={level} />
      <header>
        <button className="logo" onClick={() => go(0)}>
          <img src="./orbit.svg" alt="" />
          Nora Jin
        </button>
        <nav className={menu ? 'show' : ''} aria-label="Sections">
          {sections.map(([view, label]) => (
            <button
              key={view}
              className={(panel ?? 'map') === view ? 'selected' : ''}
              aria-current={panel === view ? 'page' : undefined}
              onClick={() => open(view)}
            >
              {label}
            </button>
          ))}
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
        {!home && (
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
        ) : (
          <>
            <div className="eyebrow">
              Chapter {number(level)} <span /> {stops[level].skill}
            </div>
            <Passport where={chapter.facts.where} roles={chapter.facts.roles} />
          </>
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
          {choice === null ? here.intro : chapter.choices[choice][1]}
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
        {!home && choice !== null && (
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
              Skip to résumé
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
              onClick={() => (level === total - 1 ? open('plan') : go(level + 1))}
            >
              {level === total - 1 ? 'Chapter 06: loading' : 'Next chapter'}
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
        <Tokens level={level} open={show} />
      </Island>
      <div className="guide">
        <Hand size={17} />{' '}
        {productAt(level).length ? 'Tap the floating logo to see what I shipped' : 'Drag to rotate'}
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
            <button
              key={isle.name}
              title={stops[i].name + ' · ' + stops[i].work}
              aria-label={'Go to ' + isle.name}
              className={i === level ? 'current' : ''}
              aria-current={i === level ? 'step' : undefined}
              onClick={() => go(i)}
            >
              <StopIcon level={i} />
            </button>
          ))}
          <i className="gap" aria-hidden="true" />
          {extras.map(([view, label, Icon]) => (
            <button
              key={view}
              title={label}
              aria-label={label}
              className={
                'extra' + (panel === view ? ' current' : '') + (view === 'plan' ? ' next' : '')
              }
              onClick={() => open(view)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </footer>
      {panel && (
        <Panels
          panel={panel}
          level={level}
          product={product}
          open={open}
          go={go}
          close={() => setPanel(null)}
        />
      )}
    </main>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
