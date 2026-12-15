import type { LucideIcon } from 'lucide-react'
import { Columns2, NotebookTabs, Workflow } from 'lucide-react'
import { profile } from './portfolio'

type Link = [label: string, url: string]

/**
 * A live, public output that floats beside the robot in its chapter.
 * Only products that open without a sign-in belong here.
 */
export type Product = {
  id: string
  level: number
  name: string
  kind: string
  icon: LucideIcon
  hue: string
  role: string
  when: string
  place: string
  star: { situation: string; task: string; action: string; result: string }
  live: Link
  more?: Link[]
  note?: string
}

export const products: Product[] = [
  {
    id: 'pathwayiq',
    level: 3,
    name: 'PathwayIQ',
    kind: 'Live product',
    icon: Columns2,
    hue: '#5fd3c4',
    role: 'Full-stack Developer & Delivery Lead',
    when: 'Apr – Jul 2026',
    place: 'Monash University · Melbourne, Australia',
    star: {
      situation:
        'Victorian students in Years 10–12 choose between TAFE, an apprenticeship and university, with pay, shortages and AI impact spread across government datasets.',
      task: 'Build a tool that lets a student weigh careers side by side, in a team of five.',
      action:
        'I built the quiz, career explorer, side-by-side comparison and personal report, integrated the matched dataset and added an AI assistant. Missing growth data shows as “Unknown”.',
      result:
        'Launched at the Monash Expo with 238 careers and no sign-up. Around 60 students, teachers and advisers tested it over three iterations.',
    },
    live: ['Open PathwayIQ', 'https://iteration3.pathwayiq.me/'],
    more: [['Source code', profile.github + '/TheTuringLab_mainProject_pathwayiq']],
  },
  {
    id: 'journal',
    level: 4,
    name: 'Release journal',
    kind: 'Team site',
    icon: NotebookTabs,
    hue: '#ffb547',
    role: 'Release lead · team of five',
    when: '2026',
    place: 'Monash University · Melbourne, Australia',
    star: {
      situation: 'In production, the browser blocked the assistant’s calls to the AI service.',
      task: 'Get the assistant answering again before launch without exposing the API key.',
      action:
        'I moved the AI request into a server-side function on AWS Lambda and managed Git and releases for the second and third iterations.',
      result:
        'The assistant worked again, the key stayed on the server, and PathwayIQ launched at the Monash Expo.',
    },
    live: ['Open the team journal', 'https://theturinglab-team.pages.dev/'],
    more: [['Try PathwayIQ', 'https://iteration3.pathwayiq.me/']],
  },
  {
    id: 'migration',
    level: 5,
    name: 'Migration agents',
    kind: 'Prototype',
    icon: Workflow,
    hue: '#b59bff',
    role: 'Business Analyst',
    when: '2026',
    place: 'Symphony3 · Melbourne, Australia',
    star: {
      situation:
        'A crawler reported success on three council websites, yet whole pages were missing.',
      task: 'Work out whether the migration was really ready to go ahead.',
      action:
        'I traced redirect loops, duplicates and restricted pages, designed a browser fallback, and prototyped five agents that sort pages by difficulty.',
      result: 'Unresolved pages are listed and flagged for a person to review before go-live.',
    },
    live: ['Open the prototype', 'https://agents-for-migration-of-symphony3.nuojin01.workers.dev/'],
    note: 'A local prototype that crawls a public council website.',
  },
]

export const productAt = (level: number) => products.filter((p) => p.level === level)
