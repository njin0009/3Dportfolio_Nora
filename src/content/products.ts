import type { LucideIcon } from 'lucide-react'
import {
  Award,
  BookOpen,
  Bike,
  CarFront,
  Clapperboard,
  Columns2,
  FileText,
  Github,
  LayoutDashboard,
  Mail,
  NotebookTabs,
  Rocket,
  Smile,
  Map as MapIcon,
  Sparkles,
  Sprout,
  Gamepad2,
  Users,
  Workflow,
} from 'lucide-react'
import { profile } from './portfolio'
import { chapters, type Star } from './journey'

/**
 * A live, public output. Each one is its own bubble: one tap opens it.
 * Only links that open without a sign-in and hold no private data belong here.
 */
export type Output = {
  id: string
  name: string
  kind: string
  icon: LucideIcon
  hue: string
  url: string
}

export const outputs: Output[] = [
  {
    id: 'pathwayiq',
    name: 'PathwayIQ',
    kind: 'Live site',
    icon: Columns2,
    hue: '#5fd3c4',
    url: 'https://iteration3.pathwayiq.me/',
  },
  {
    id: 'video',
    name: 'Promo video',
    kind: 'Video',
    icon: Clapperboard,
    hue: '#ff8fb1',
    url: 'https://drive.google.com/file/d/1dThERfuwrqktVjlLoYlvMIriqnuhFM-b/view?usp=sharing',
  },
  {
    id: 'journal',
    name: 'Team website',
    kind: 'Team site',
    icon: NotebookTabs,
    hue: '#ffb547',
    url: 'https://theturinglab-team.pages.dev/',
  },
  {
    id: 'code',
    name: 'Source code',
    kind: 'GitHub',
    icon: Github,
    hue: '#c9d3ff',
    url: profile.github + '/TheTuringLab_mainProject_pathwayiq',
  },
  {
    id: 'migration',
    name: 'Migration agents',
    kind: 'Prototype',
    icon: Workflow,
    hue: '#b59bff',
    url: 'https://agents-for-migration-of-symphony3.nuojin01.workers.dev/',
  },
  {
    id: 'dashboard',
    name: 'Emergency dashboard',
    kind: 'Confluence demo',
    icon: LayoutDashboard,
    hue: '#7fd0ff',
    url: 'https://emergencydashboard-conflunceauto.nuojin01.workers.dev/',
  },
  {
    id: 'studycouch',
    name: 'StudyCouch',
    kind: 'Live site',
    icon: Users,
    hue: '#9be37a',
    url: 'https://rubystudycouch.pages.dev/',
  },
  {
    id: 'studycouch-code',
    name: 'StudyCouch code',
    kind: 'GitHub',
    icon: Github,
    hue: '#c9d3ff',
    url: profile.github + '/Rubystudycouch',
  },
  {
    id: 'microsoft',
    name: 'Microsoft interview site',
    kind: 'Portfolio',
    icon: Sprout,
    hue: '#7fb8ff',
    url: 'https://microsoft-interview2.nuojin01.workers.dev/',
  },
]

export const output = (id: string) => outputs.find((o) => o.id === id)!

/** One crystal in the project lab. Every output inside is listed on its own. */
export type LabProject = {
  id: string
  name: string
  role: string
  when: string
  place: string
  icon: LucideIcon
  hue: string
  summary: string
  stats: [value: string, label: string][]
  outputs: string[]
  star?: Star
  lessons?: string[]
  level?: number
}

export const lab: LabProject[] = [
  {
    id: 'pathwayiq',
    name: 'PathwayIQ',
    role: 'Full-stack Developer & Delivery Lead',
    when: 'Apr – Jul 2026',
    place: 'Monash University · team of five',
    icon: Columns2,
    hue: '#5fd3c4',
    summary: 'Students compare 238 careers side by side. Launched at the Monash Expo.',
    stats: [
      ['238', 'careers'],
      ['~60', 'people tested it'],
      ['0', 'personal data stored'],
      ['70/89', 'commits mine'],
    ],
    outputs: ['pathwayiq', 'video', 'journal', 'code'],
    star: chapters[2].star,
    level: 3,
  },
  {
    id: 'symphony3',
    name: 'Symphony3 agents',
    role: 'Business Analyst',
    when: '2026',
    place: 'Symphony3 · Melbourne',
    icon: Workflow,
    hue: '#b59bff',
    summary: 'Agents flag every council page a crawler missed. Plus auto-built Confluence pages.',
    stats: [
      ['3', 'council websites'],
      ['5', 'agents'],
      ['Every', 'missed page listed'],
    ],
    outputs: ['migration', 'dashboard'],
    star: chapters[4].star,
    level: 5,
  },
  {
    id: 'polestar',
    name: 'Polestar releases',
    role: 'Senior Product Development Engineer, Testing Center',
    when: 'Jun 2023 – Apr 2024',
    place: 'ECARX · China · Sweden',
    icon: CarFront,
    hue: '#ff9b78',
    summary: 'Teams in China and Sweden agreed what should block a release.',
    stats: [
      ['2', 'countries'],
      ['2', 'reports per review'],
      ['P417', 'Polestar programme'],
    ],
    outputs: [],
    star: chapters[0].star,
    level: 1,
  },
  {
    id: 'helloride',
    name: 'Market entry',
    role: 'Product Marketing Manager Intern',
    when: 'Nov – Dec 2025',
    place: 'HelloRide · Melbourne',
    icon: Bike,
    hue: '#ffbad7',
    summary: 'Rider and competitor research for entering the Australian market.',
    stats: [
      ['NexStar', 'Excellence Award'],
      ['City of', 'Melbourne'],
    ],
    outputs: [],
    star: {
      situation: 'HelloRide was weighing how to enter the Australian market.',
      task: 'Recommend how to enter.',
      action: 'I studied potential riders and competitors before making the recommendation.',
      result: 'The work earned the City of Melbourne NexStar Excellence Award.',
    },
    level: 2,
  },
  {
    id: 'side',
    name: 'Side builds',
    role: 'Developer',
    when: '2025 – 26',
    place: 'StudyCouch · GlowCheck · Cloud pose',
    icon: Gamepad2,
    hue: '#9be37a',
    summary: 'A study app, a UV safety backend and a pose model in the cloud.',
    stats: [
      ['3', 'builds'],
      ['<200 ms', 'GlowCheck responses'],
      ['K8s', 'pose model deploy'],
    ],
    outputs: ['studycouch', 'studycouch-code'],
  },
  {
    id: 'lessons',
    name: 'Lessons from a no',
    role: 'Job hunt',
    when: '2026',
    place: 'Two portfolios, two rejections',
    icon: Sprout,
    hue: '#ffd166',
    summary: 'Sites I built for roles I didn’t get. Each one made this one better.',
    stats: [
      ['2', 'portfolios'],
      ['2', 'nos'],
      ['1', 'sharper site'],
    ],
    outputs: ['microsoft'],
    lessons: [
      'Proof beats polish: every claim here opens something real.',
      'Build for any reader, not one company.',
      'Each version got clearer. So will the next.',
    ],
  },
]

/** A floating bubble in a scene: an output link or a page inside the site. */
export type Bubble = {
  id: string
  name: string
  kind: string
  icon: LucideIcon
  hue: string
  url?: string
  panel?: string
}

const fromOutput = (id: string): Bubble => output(id)
const story: Bubble = {
  id: 'story',
  name: 'The story',
  kind: 'STAR',
  icon: BookOpen,
  hue: '#fff1ce',
  panel: 'story',
}

export const sceneBubbles: Bubble[][] = [
  [
    {
      id: 'projects',
      name: 'Projects',
      kind: 'Discs',
      icon: Sparkles,
      hue: '#81e9ff',
      panel: 'projects',
    },
    {
      id: 'map',
      name: 'Career map',
      kind: 'All stops',
      icon: MapIcon,
      hue: '#ffd166',
      panel: 'map',
    },
  ],
  [story],
  [story],
  [story, fromOutput('pathwayiq'), fromOutput('video'), fromOutput('code')],
  [story, fromOutput('journal')],
  [story, fromOutput('migration'), fromOutput('dashboard')],
  [
    {
      id: 'profile',
      name: 'Profile',
      kind: 'Player card',
      icon: Smile,
      hue: '#ffd166',
      panel: 'about',
    },
    {
      id: 'badges',
      name: 'Badges',
      kind: '2 / 5',
      icon: Award,
      hue: '#ffb547',
      panel: 'certificates',
    },
    {
      id: 'quests',
      name: 'Side quests',
      kind: 'Interests',
      icon: Gamepad2,
      hue: '#9be37a',
      panel: 'interests',
    },
    { id: 'future', name: 'Future', kind: 'Roadmap', icon: Rocket, hue: '#ff8fb1', panel: 'plan' },
    {
      id: 'resume',
      name: 'Résumé',
      kind: 'One page',
      icon: FileText,
      hue: '#c9d3ff',
      panel: 'resume',
    },
    {
      id: 'contact',
      name: 'Contact',
      kind: 'Say hi',
      icon: Mail,
      hue: '#81e9ff',
      panel: 'contact',
    },
  ],
]
