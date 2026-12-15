import { useState, type CSSProperties } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Download,
  BadgeCheck,
  Hourglass,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
} from 'lucide-react'
import {
  careerPlan,
  certificates,
  education,
  experience,
  interests,
  skillGroups,
} from '../content/about'
import { profile, projects, RESUME } from '../content/portfolio'
import type { Panel } from './Panels'

type Nav = { open: (view: Panel) => void; go: (index: number) => void }

export function Certificates() {
  const earned = certificates.filter((c) => c.status === 'earned')
  const working = certificates.filter((c) => c.status === 'in-progress')
  return (
    <>
      <p className="minor">
        <Award size={17} /> Badges unlocked · 2 / 5
      </p>
      <h2>Still levelling up</h2>
      <div className="cert-grid">
        {earned.map((c) => (
          <article key={c.name} className="cert earned">
            <BadgeCheck />
            <b>{c.name}</b>
            <small>{c.issuer} · Earned</small>
          </article>
        ))}
        {working.map((c) => (
          <article key={c.name} className="cert">
            <Hourglass />
            <b>{c.name}</b>
            <small>
              {c.issuer} · {c.note}
            </small>
          </article>
        ))}
      </div>
      <h3>Skills</h3>
      <SkillList />
    </>
  )
}

function SkillList() {
  return (
    <dl className="skill-groups">
      {skillGroups.map(([group, items]) => (
        <div key={group}>
          <dt>{group}</dt>
          <dd className="tags">
            {items.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Interests() {
  return (
    <>
      <p className="minor">Side quests</p>
      <h2>Off the clock</h2>
      <p>Tap a bubble.</p>
      <QuestBubbles />
    </>
  )
}

function QuestBubbles() {
  const [on, setOn] = useState(0)
  return (
    <>
      <div className="quest-bubbles" role="group" aria-label="Interests">
        {interests.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            className={on === i ? 'on' : ''}
            aria-pressed={on === i}
            onClick={() => setOn(i)}
            style={{ '--i': i } as CSSProperties}
          >
            <span className="orb" aria-hidden="true">
              <Icon />
            </span>
            <b>{name}</b>
          </button>
        ))}
      </div>
      <p className="quest-note" key={on}>
        {interests[on].detail}
      </p>
    </>
  )
}

const short = (name: string) =>
  name.match(/\(([^)]+)\)/)?.[1] ?? name.replace(/^(Microsoft|AWS Certified) /, '')

/** A road from where I've been to where I'm heading, with certificates as stepping stones. */
export function Plan({ open }: Pick<Nav, 'open'>) {
  const earned = certificates.filter((c) => c.status === 'earned')
  const working = certificates.filter((c) => c.status === 'in-progress')
  const [now, next, always] = careerPlan
  return (
    <>
      <p className="minor">Chapter 06 · loading</p>
      <h2>Where I’m heading</h2>
      <ol className="road">
        <li className="stop past">
          <i aria-hidden="true">
            <BadgeCheck />
          </i>
          <small>2021 – 2026</small>
          <b>Finance → testing → product → delivery</b>
        </li>
        <li className="stones" aria-label="Certificates earned">
          {earned.map((c) => (
            <span key={c.name} className="earned">
              <BadgeCheck size={14} /> {short(c.name)}
            </span>
          ))}
        </li>
        <li className="stop now">
          <span className="pin">You are here</span>
          <i aria-hidden="true">
            <MapPin />
          </i>
          <small>{now.when}</small>
          <b>{now.title}</b>
        </li>
        <li className="stones" aria-label="Certificates in progress">
          {working.map((c) => (
            <span key={c.name}>
              <Hourglass size={14} /> {short(c.name)}
              {c.note?.includes('2027') ? ' · Jan 2027' : ''}
            </span>
          ))}
        </li>
        <li className="stop next">
          <i aria-hidden="true">
            <Rocket />
          </i>
          <small>{next.when}</small>
          <b>{next.title}</b>
        </li>
      </ol>
      <p className="always">
        <Sparkles size={16} aria-hidden="true" /> {always.title}: {always.detail}
      </p>
      <button className="primary" onClick={() => open('contact')}>
        Write chapter 06 with me <ArrowRight />
      </button>
    </>
  )
}

const jumps = [
  ['r-experience', 'Experience'],
  ['r-projects', 'Projects'],
  ['r-skills', 'Skills'],
  ['r-certs', 'Certificates'],
  ['r-plan', 'Career plan'],
  ['r-interests', 'Interests'],
  ['r-contact', 'Contact'],
] as const

export function Resume({ go }: Pick<Nav, 'go'>) {
  return (
    <div className="resume">
      <p className="minor">Résumé view · Everything on one page</p>
      <h2>{profile.name}</h2>
      <p className="lead">Business analyst who builds. Learn it all, not know it all.</p>
      <a className="primary download-cv" href={RESUME} download>
        <Download size={18} /> Download résumé (PDF)
      </a>
      <nav className="jump" aria-label="Résumé sections">
        {jumps.map(([id, label]) => (
          <a
            key={id}
            href={'#' + id}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <h3 id="r-experience">Experience</h3>
      <ol className="timeline">
        {experience.map((r) => (
          <li key={r.org + r.period}>
            <small>
              {r.period} · {r.place}
            </small>
            <b>{r.title}</b>
            <span className="org">{r.org}</span>
            <ul>
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {r.level !== undefined && (
              <button className="story-link" onClick={() => go(r.level!)}>
                Play this chapter <ArrowRight size={15} />
              </button>
            )}
          </li>
        ))}
      </ol>
      <h3>Education</h3>
      <ul className="plain">
        {education.map((e) => (
          <li key={e.degree}>
            <b>{e.degree}</b> · {e.school}, {e.place}
          </li>
        ))}
      </ul>

      <h3 id="r-projects">Projects</h3>
      <ul className="plain">
        {projects.map((p) => (
          <li key={p.title}>
            <b>{p.title}</b> · {p.role}
            {p.links?.map(([label, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {label} <ArrowUpRight size={14} />
              </a>
            ))}
          </li>
        ))}
      </ul>

      <h3 id="r-skills">Skills</h3>
      <SkillList />

      <h3 id="r-certs">Certificates</h3>
      <ul className="plain">
        {certificates.map((c) => (
          <li key={c.name}>
            <b>{c.name}</b> · {c.issuer} · {c.status === 'earned' ? 'Earned' : c.note}
          </li>
        ))}
      </ul>

      <h3 id="r-plan">Career plan</h3>
      <ul className="plain">
        {careerPlan.map((s) => (
          <li key={s.when}>
            <b>{s.when}:</b> {s.title}
          </li>
        ))}
      </ul>

      <h3 id="r-interests">Interests</h3>
      <p>{interests.map((i) => i.name).join(' · ')}</p>

      <h3 id="r-contact">Contact</h3>
      <div className="links">
        <a href={'mailto:' + profile.email}>
          <Mail /> {profile.email}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
      </div>
    </div>
  )
}
