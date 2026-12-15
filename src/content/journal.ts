/** Nora's journal: one double page per part of her story, in the scrapbook style she chose. */
import type { JournalNote, JournalPrint, JournalSpread } from '../ui/Journal'
import { careerPlan, certificates } from './about'
import { chapters, home } from './journey'
import { profile } from './portfolio'

const img = (file: string) => './images/' + file
const papers = ['#f3ecdf', '#eef0f6', '#f5e9e4', '#eaf2ec']

/** The usual layout: a print on the left page, a pen title and a taped card on the right. */
function page(
  i: number,
  label: string,
  print: Omit<JournalPrint, 'x' | 'y' | 'w'> | null,
  left: [string, string],
  pen: [string, string],
  card: [string, string],
): JournalSpread {
  const notes: JournalNote[] = [
    { style: 'card', x: 8, y: 66, w: 32, rotate: 2, title: left[0], body: left[1] },
    { style: 'pen', x: 56, y: 9, w: 38, title: pen[0], body: pen[1] },
    { style: 'card', tape: true, x: 58, y: 57, w: 34, rotate: -2, title: card[0], body: card[1] },
  ]
  return {
    id: label,
    label,
    paper: papers[i % papers.length],
    prints: print ? [{ x: 9, y: 8, w: 28, rotate: i % 2 ? 3 : -4, ...print }] : [],
    notes,
  }
}

/** A page of cards only, for lists like badges and the road ahead. */
function cards(
  i: number,
  label: string,
  pen: [string, string],
  list: [string, string][],
): JournalSpread {
  const spots = [
    { x: 9, y: 52, rotate: 2 },
    { x: 57, y: 11, rotate: -2 },
    { x: 57, y: 55, rotate: 1.5 },
  ]
  return {
    id: label,
    label,
    paper: papers[i % papers.length],
    notes: [
      { style: 'pen', x: 8, y: 9, w: 36, title: pen[0], body: pen[1] },
      ...list.slice(0, 3).map(
        ([title, body], k): JournalNote => ({
          style: 'card',
          tape: k === 0,
          w: 33,
          title,
          body,
          ...spots[k],
        }),
      ),
    ],
  }
}

const earned = certificates.filter((c) => c.status === 'earned')
const working = certificates.filter((c) => c.status !== 'earned')
const short = (name: string) =>
  name
    .replace('Project Management Professional (PMP)', 'PMP')
    .replace('AWS Certified AI Practitioner', 'AWS AI Practitioner')
    .replace('Microsoft Power BI Data Analyst (PL-300)', 'Power BI PL-300')
    .replace('Microsoft Azure AI-103', 'Azure AI-103')
    .replace('Entry Certificate in Business Analysis (ECBA)', 'IIBA ECBA')

export const spreads: JournalSpread[] = [
  page(
    0,
    'Profile',
    { src: img('nora-portrait.png'), caption: 'Nora · Melbourne' },
    ['3 · 3 · 3', 'Countries, languages, years'],
    ['Hi, I’m Nora.', 'Business analyst who builds.'],
    ['Learn it all,', 'not know it all.'],
  ),
  page(
    1,
    'Side quests',
    { src: img('stage-6.webp'), caption: 'Off the clock' },
    ['Favourite', 'AI agents on my own machine'],
    ['Side quests', 'Agents · games · latte art · fiction · travel · cats'],
    ['Barista certified', 'Latte art, for real.'],
  ),
  cards(
    2,
    'Badges',
    ['Badges ' + earned.length + ' / ' + certificates.length, 'Two earned, three on the way.'],
    [
      ['Earned', earned.map((c) => short(c.name)).join(' · ')],
      ['In progress', working.map((c) => short(c.name)).join(' · ')],
      ['Next exam', 'Azure AI-103, January 2027'],
    ],
  ),
  page(
    3,
    'Stop 00 · Dongfeng Motor',
    { src: img('v1.jpg'), caption: 'China · 2021' },
    ['Stop 00', home.title],
    [home.name, home.intro],
    ['Next stop', 'ECARX, China and Sweden'],
  ),
  ...chapters.map((c, k) => {
    const [role, org, when] = c.facts.roles[c.facts.roles.length - 1]
    return page(
      4 + k,
      'Chapter ' + String(k + 1).padStart(2, '0') + ' · ' + c.name,
      { src: img(c.story.image), caption: c.name },
      ['Chapter ' + String(k + 1).padStart(2, '0'), c.title],
      [org, role + ' · ' + when],
      ['Result', c.facts.result],
    )
  }),
  cards(
    9,
    'Future',
    ['Chapter 06', 'Loading…'],
    careerPlan.map((p): [string, string] => [p.when, p.title]),
  ),
  page(
    10,
    'Contact',
    { src: img('journey.jpg'), caption: 'Say hi!', tape: true },
    ['Based in', profile.city],
    ['Let’s cross orbits.', profile.email],
    ['Find me on', 'LinkedIn · GitHub'],
  ),
]

/** Which double page each sub page opens on. */
export function spreadFor(panel: string, level: number) {
  if (panel === 'interests') return 1
  if (panel === 'certificates') return 2
  if (panel === 'story') return 3 + Math.max(0, level)
  if (panel === 'plan') return 9
  if (panel === 'contact') return 10
  return 0
}
export const journalPanels = ['about', 'interests', 'certificates', 'story', 'plan', 'contact']
