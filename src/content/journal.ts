/**
 * Nora's journal: one double page per part of her story, in the scrapbook style she chose.
 * Every note and photo can be tapped; its `zoom` is the short card that opens. Keep zoom
 * text to a sentence or two: the book is the whole page, nothing scrolls below it.
 */
import type { JournalNote, JournalPrint, JournalSpread, JournalZoom } from '../ui/Journal'
import { careerPlan, certificates, interests } from './about'
import { chapters, home } from './journey'
import { profile, RESUME } from './portfolio'

const img = (file: string) => './images/' + file
const cert = (file: string) => './images/certs/' + file
const papers = ['#f3ecdf', '#eef0f6', '#f5e9e4', '#eaf2ec']

type Line = [title: string, body: string, zoom?: JournalZoom]
type Print = Omit<JournalPrint, 'x' | 'y' | 'w'>

/** The usual layout: a print on the left page, a pen title and a taped card on the right. */
function page(i: number, label: string, print: Print | null, left: Line, pen: Line, card: Line) {
  const notes: JournalNote[] = [
    { style: 'card', x: 8, y: 66, w: 32, rotate: 2, title: left[0], body: left[1], zoom: left[2] },
    { style: 'pen', x: 56, y: 9, w: 38, title: pen[0], body: pen[1], zoom: pen[2] },
    {
      style: 'card',
      tape: true,
      x: 58,
      y: 57,
      w: 34,
      rotate: -2,
      title: card[0],
      body: card[1],
      zoom: card[2],
    },
  ]
  const spread: JournalSpread = {
    id: label,
    label,
    paper: papers[i % papers.length],
    prints: print ? [{ x: 9, y: 8, w: 28, rotate: i % 2 ? 3 : -4, ...print }] : [],
    notes,
  }
  return spread
}

/** A page of cards only, for the road ahead. */
function cards(i: number, label: string, pen: Line, list: Line[]): JournalSpread {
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
      { style: 'pen', x: 8, y: 9, w: 36, title: pen[0], body: pen[1], zoom: pen[2] },
      ...list.slice(0, 3).map(
        ([title, body, zoom], k): JournalNote => ({
          style: 'card',
          tape: k === 0,
          w: 33,
          title,
          body,
          zoom,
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
    .replace('AWS Educate Introduction to Generative AI', 'AWS Generative AI')
    .replace('Microsoft Power BI Data Analyst (PL-300)', 'Power BI PL-300')
    .replace('Microsoft Azure AI-103', 'Azure AI-103')
    .replace('Entry Certificate in Business Analysis (ECBA)', 'IIBA ECBA')

const contactLinks = [
  { href: profile.linkedin, label: 'LinkedIn' },
  { href: profile.github, label: 'GitHub' },
]

/** The badges page: two certificate prints, then what is earned and what is next. */
const badges: JournalSpread = {
  id: 'Badges',
  label: 'Badges',
  paper: papers[2],
  prints: [
    {
      src: cert('pmp.webp'),
      x: 9,
      y: 25,
      w: 32,
      rotate: -3,
      aspect: '1000 / 773',
      caption: 'PMP · PMI',
      zoom: {
        title: 'Project Management Professional',
        text: 'Granted by PMI in June 2024, valid to June 2027.',
        images: [cert('pmp.webp')],
      },
    },
    {
      src: cert('aws-genai.webp'),
      x: 58,
      y: 8,
      w: 17,
      rotate: 4,
      aspect: '1 / 1',
      fit: 'contain',
      caption: 'AWS',
      zoom: {
        title: 'Introduction to Generative AI',
        text: 'AWS Educate training badge from AWS Training and Certification.',
        images: [cert('aws-genai.webp')],
      },
    },
  ],
  notes: [
    {
      style: 'pen',
      x: 8,
      y: 7,
      w: 36,
      title: 'Badges ' + earned.length + ' / ' + certificates.length,
      body: 'Tap a print to see it.',
    },
    {
      style: 'card',
      x: 8,
      y: 67,
      w: 34,
      rotate: 1.5,
      title: 'Earned',
      body: earned.map((c) => short(c.name)).join(' · '),
      zoom: {
        title: 'Earned',
        text: earned.map((c) => c.name + ', ' + c.issuer).join('. ') + '.',
      },
    },
    {
      style: 'card',
      tape: true,
      x: 58,
      y: 52,
      w: 34,
      rotate: -2,
      title: 'In progress',
      body: working.map((c) => short(c.name)).join(' · '),
      zoom: {
        title: 'In progress',
        text:
          working.map((c) => short(c.name) + ': ' + (c.note ?? '').toLowerCase()).join('. ') + '.',
      },
    },
  ],
}

export const spreads: JournalSpread[] = [
  page(
    0,
    'Profile',
    {
      src: img('nora-portrait.png'),
      caption: 'Nora · Melbourne',
      zoom: {
        title: 'Nora Jin',
        text: 'Master of IT, Monash University. Based in Melbourne.',
        images: [img('nora-portrait.png')],
      },
    },
    [
      '3 · 3 · 3',
      'Countries, languages, years',
      {
        title: '3 · 3 · 3',
        text: 'Worked in China, Sweden and Australia. Speaks English, Mandarin and Japanese. 3 years across testing, product and delivery.',
      },
    ],
    [
      'Hi, I’m Nora.',
      'Business analyst who builds.',
      {
        title: 'Hi, I’m Nora.',
        text: 'I sit between business and engineering and turn messy needs into clear decisions.',
        links: [{ href: RESUME, label: 'Résumé PDF', download: true }],
      },
    ],
    [
      'Learn it all,',
      'not know it all.',
      {
        title: 'Next level',
        text: 'Business analyst or product owner first, then technical product manager.',
      },
    ],
  ),
  page(
    1,
    'Side quests',
    {
      src: img('stage-6.webp'),
      caption: 'Off the clock',
      zoom: {
        title: 'Off the clock',
        text: interests.map((x) => x.name).join(' · '),
      },
    },
    ['Favourite', 'AI agents on my own machine', { title: 'Favourite', text: interests[0].detail }],
    [
      'Side quests',
      'Agents · games · latte art · fiction · travel · cats',
      {
        title: 'Side quests',
        text: 'Building AI agents, making games, latte art, writing fiction, travel, and cats.',
      },
    ],
    [
      'Barista certified',
      'Latte art, for real.',
      {
        title: 'Barista certified',
        text: 'Barista Basics and Coffee Art workshops, Barista Basics Coffee Academy, December 2026.',
        images: [cert('barista-basics.webp'), cert('barista-art.webp')],
      },
    ],
  ),
  badges,
  page(
    3,
    'Stop 00 · Dongfeng Motor',
    {
      src: img('v1.jpg'),
      caption: 'China · 2021',
      zoom: { title: home.name, text: home.intro, images: [img('v1.jpg')] },
    },
    ['Stop 00', home.title, { title: 'First desk', text: home.intro, play: 0 }],
    [home.name, home.intro],
    ['Next stop', 'ECARX, China and Sweden'],
  ),
  ...chapters.map((c, k) => {
    const [role, org, when] = c.facts.roles[c.facts.roles.length - 1]
    const no = 'Chapter ' + String(k + 1).padStart(2, '0')
    return page(
      4 + k,
      no + ' · ' + c.name,
      {
        src: img(c.story.image),
        caption: c.name,
        zoom: { title: c.story.title, text: c.story.intro, images: [img(c.story.image)] },
      },
      [no, c.title, { title: c.title, text: c.star.situation, play: k + 1 }],
      [
        org,
        role + ' · ' + when,
        {
          title: c.facts.where,
          text: c.facts.roles.map(([r, o, w]) => o + ': ' + r + ', ' + w).join('. ') + '.',
        },
      ],
      [
        'Result',
        c.facts.result,
        { title: 'What I did', text: c.star.action + ' ' + c.star.result },
      ],
    )
  }),
  cards(
    9,
    'Future',
    [
      'Chapter 06',
      'Loading…',
      { title: 'Chapter 06', text: 'To be continued. Want to write it with me?' },
    ],
    careerPlan.map((p): Line => [p.when, p.title, { title: p.title, text: p.detail }]),
  ),
  page(
    10,
    'Contact',
    { src: img('journey.jpg'), caption: 'Say hi!', tape: true },
    ['Based in', profile.city],
    [
      'Let’s cross orbits.',
      profile.email,
      {
        title: 'Let’s cross orbits.',
        text: 'A project, a question, or a tip for my next adventure? I’d love to hear it.',
        links: [{ href: 'mailto:' + profile.email, label: 'Email me' }, ...contactLinks],
      },
    ],
    ['Find me on', 'LinkedIn · GitHub', { title: 'Find me on', links: contactLinks }],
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
