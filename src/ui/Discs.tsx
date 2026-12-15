import { useState } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { lab, output } from '../content/products'
import DiscCascade, { type DiscCascadeItem, type DiscPattern } from './DiscCascade'
import { StarGrid } from './ProjectParts'

/** Label art for each project's disc: pattern, then background, figure and accent. */
const art: Record<string, [DiscPattern, [string, string, string]]> = {
  pathwayiq: ['sunburst', ['#0f2b33', '#5fd3c4', '#f4efe6']],
  symphony3: ['rings', ['#1f1846', '#b59bff', '#ffd166']],
  polestar: ['horizon', ['#f2e3c6', '#ff6f4a', '#1b2440']],
  helloride: ['halftone', ['#ffe0ec', '#e2457f', '#2a2a4a']],
  side: ['mosaic', ['#e9f7dc', '#3b8a2a', '#1b1d1f']],
  lessons: ['eclipse', ['#ffd166', '#2b2622', '#e8572b']],
}

const items: DiscCascadeItem[] = lab.map((p) => ({
  title: p.name,
  pattern: art[p.id]?.[0],
  palette: art[p.id]?.[1],
  credits: [
    { label: 'Role', value: p.role },
    { label: 'Year', value: p.when },
    { label: 'Where', value: p.place },
    { label: 'Proof', value: p.stats.slice(0, 3).map(([v, l]) => v + ' ' + l) },
  ],
  fine: p.place,
  links: p.outputs.map((id) => {
    const o = output(id)
    return { label: o.name, kind: o.kind, href: o.url }
  }),
  note: p.outputs.length ? undefined : 'Internal work, so there’s no public link.',
}))

/** Projects as a shelf of discs. Each disc opens its links; the active one can show its STAR story. */
export default function Discs({ go }: { go: (level: number) => void }) {
  const [active, setActive] = useState(0)
  const [story, setStory] = useState(false)
  const project = lab[active]
  return (
    <div className="discs">
      <p className="minor">Projects · {lab.length} discs</p>
      <DiscCascade
        items={items}
        height="min(620px, 74svh)"
        discSize="clamp(150px, min(42vmin, 30vw), 330px)"
        defaultIndex={0}
        indexLabel="Index"
        hint="Drag, swipe or use ← → to browse"
        spin={30}
        background="radial-gradient(120% 120% at 50% 0%, #1d2a66 0%, #0a0f2c 72%)"
        color="#eef2ff"
        serif='"Outfit Variable", system-ui, sans-serif'
        sans='"Plus Jakarta Sans Variable", system-ui, sans-serif'
        ariaLabel="Projects"
        onIndexChange={(i) => {
          setActive(i)
          setStory(false)
        }}
        onSelect={() => setStory((s) => !s)}
      />
      <div className="disc-more">
        {project.star && (
          <button className="glass" aria-expanded={story} onClick={() => setStory(!story)}>
            <BookOpen size={17} /> {story ? 'Hide the story' : 'STAR in 30 seconds'}
          </button>
        )}
        {project.level !== undefined && (
          <button className="primary" onClick={() => go(project.level!)}>
            Play this chapter <ArrowRight />
          </button>
        )}
      </div>
      {project.lessons && (
        <ul className="lessons">
          {project.lessons.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
      {story && project.star && <StarGrid star={project.star} />}
    </div>
  )
}
