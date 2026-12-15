import { ArrowRight, ArrowUpRight, Award, BadgeCheck, Hourglass, Mail } from 'lucide-react'
import {
  careerPlan,
  certificates,
  education,
  experience,
  interests,
  skillGroups,
} from '../content/about'
import { profile, projects } from '../content/portfolio'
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
      <h2>Certified, and still levelling up</h2>
      <p>Two certificates earned, three in progress. The skills below come from real projects.</p>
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
      <p>Most of these end up feeding back into my work, especially the agents and the games.</p>
      <div className="interest-grid">
        {interests.map(({ name, detail, icon: Icon }) => (
          <article key={name}>
            <i>
              <Icon />
            </i>
            <b>{name}</b>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </>
  )
}

export function Plan({ open }: Pick<Nav, 'open'>) {
  return (
    <>
      <p className="minor">Chapter 06 · loading</p>
      <h2>To be continued, maybe with your team.</h2>
      <div className="loading" role="img" aria-label="Next chapter loading">
        <span />
      </div>
      <p>
        I’m looking for business analyst, product owner and analyst roles in Melbourne. Here’s the
        route I’m on.
      </p>
      <ol className="plan">
        {careerPlan.map((step) => (
          <li key={step.when}>
            <small>{step.when}</small>
            <b>{step.title}</b>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
      <div className="badges-mini">
        {certificates.map((c) => (
          <span key={c.name} className={c.status === 'earned' ? 'earned' : ''}>
            {c.status === 'earned' ? <BadgeCheck size={15} /> : <Hourglass size={15} />}
            {c.name.match(/\(([^)]+)\)/)?.[1] ?? c.name.replace(/^(Microsoft|AWS Certified) /, '')}
          </span>
        ))}
      </div>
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
      <p className="lead">
        Business analyst who builds. I’ve tested Volvo infotainment, helped Polestar teams agree
        when to ship, and built AI tools for students and councils.
      </p>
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
