import type { LucideIcon } from 'lucide-react'
import { Bot, Cat, Coffee, Gamepad2, NotebookPen, Plane } from 'lucide-react'

export type Certificate = {
  name: string
  issuer: string
  status: 'earned' | 'in-progress'
  note?: string
}

export const certificates: Certificate[] = [
  {
    name: 'Project Management Professional (PMP)',
    issuer: 'PMI',
    status: 'earned',
  },
  {
    name: 'AWS Educate Introduction to Generative AI',
    issuer: 'AWS Training and Certification',
    status: 'earned',
    note: 'Training badge',
  },
  {
    name: 'Microsoft Power BI Data Analyst (PL-300)',
    issuer: 'Microsoft',
    status: 'in-progress',
    note: 'Studying now',
  },
  {
    name: 'Microsoft Azure AI-103',
    issuer: 'Microsoft',
    status: 'in-progress',
    note: 'Exam booked for January 2027',
  },
  {
    name: 'Entry Certificate in Business Analysis (ECBA)',
    issuer: 'IIBA',
    status: 'in-progress',
    note: 'Preparing now',
  },
]

export type Interest = { name: string; detail: string; icon: LucideIcon }

export const interests: Interest[] = [
  {
    name: 'Building AI agents',
    detail: 'Multi-agent prototypes running open models from Hugging Face on my own machine.',
    icon: Bot,
  },
  {
    name: 'Making games',
    detail: 'I design small games in my spare time.',
    icon: Gamepad2,
  },
  {
    name: 'Coffee and cooking',
    detail: 'Latte art and home cooking. I hold a barista certificate.',
    icon: Coffee,
  },
  {
    name: 'Writing fiction',
    detail: 'I write stories in my own time.',
    icon: NotebookPen,
  },
  {
    name: 'Travel',
    detail: 'Exploring new cities and their food.',
    icon: Plane,
  },
  { name: 'Cats', detail: 'Happiest with a cat nearby.', icon: Cat },
]

export type PlanStep = { when: string; title: string; detail: string }

export const careerPlan: PlanStep[] = [
  {
    when: 'Now',
    title: 'Business analyst or product owner',
    detail:
      'Join a team where I sit between business and engineering and turn messy needs into clear decisions.',
  },
  {
    when: 'Next',
    title: 'Technical product manager',
    detail:
      'Own a product end to end, using my testing and build experience to make sound technical calls.',
  },
  {
    when: 'Along the way',
    title: 'Keep learning',
    detail: 'Power BI, Azure AI and the IIBA ECBA, alongside real delivery work.',
  },
]

export type Role = {
  org: string
  title: string
  period: string
  place: string
  points: string[]
  level?: number
}

/** Flat timeline for the résumé view. `level` links a role to its chapter in the journey. */
export const experience: Role[] = [
  {
    org: 'Symphony3',
    title: 'Business Analyst',
    period: '2026',
    place: 'Melbourne · GovTech',
    points: [
      'Traced why a crawler missed pages on three council websites and designed a browser fallback.',
      'Designed a five-agent triage flow that sends the hardest pages to people for review.',
    ],
    level: 5,
  },
  {
    org: 'PathwayIQ · Monash University',
    title: 'Full-stack Developer & Delivery Lead',
    period: 'Apr – Jul 2026',
    place: 'Melbourne · team of five',
    points: [
      'Built the quiz, career explorer, side-by-side comparison and personal report for 238 careers.',
      'Managed releases and moved the AI assistant behind a server-side function before launch at the Monash Expo.',
    ],
    level: 3,
  },
  {
    org: 'HelloRide',
    title: 'Product Marketing Manager Intern',
    period: 'Nov – Dec 2025',
    place: 'Melbourne · hybrid',
    points: [
      'Ran user research and competitor analysis before recommending how to enter the Australian market.',
      'The work earned the City of Melbourne NexStar Excellence Award.',
    ],
    level: 2,
  },
  {
    org: 'FutureLab',
    title: 'Product & Technology Intern',
    period: 'Jun – Jul 2025',
    place: 'Remote · Australia, Malaysia, UK',
    points: ['Monash x Warwick virtual internship with teammates in three countries.'],
  },
  {
    org: 'ECARX',
    title: 'Senior Product Development Engineer, Testing Center',
    period: 'Jun 2023 – Apr 2024',
    place: 'China · Sweden',
    points: [
      'Agreed go/no-go release criteria for Polestar P417 with teams in China and Sweden.',
      'Wrote change-impact assessments plus technical and executive reports for each review.',
    ],
    level: 1,
  },
  {
    org: 'iSoftStone',
    title: 'Software Engineer',
    period: 'Apr 2022 – Jun 2023',
    place: 'China · Gothenburg, Sweden',
    points: [
      'Tested Volvo infotainment systems and built Python test automation.',
      'Worked on site with Volvo and Polestar R&D in Gothenburg.',
    ],
    level: 1,
  },
  {
    org: 'Dongfeng Motor',
    title: 'Accounting Assistant Intern',
    period: 'Aug – Oct 2021',
    place: 'China',
    points: ['Reconciled accounts and archived over 100 financial documents.'],
    level: 0,
  },
]

export const education = [
  {
    school: 'Monash University',
    degree: 'Master of Information Technology',
    place: 'Melbourne',
  },
  {
    school: 'Changchun Normal University',
    degree: 'Bachelor of Economics and Finance',
    place: 'China',
  },
]

export const skillGroups: [string, string[]][] = [
  [
    'Business analysis',
    ['Stakeholder interviews', 'Requirements', 'Go/no-go criteria', 'Executive reporting'],
  ],
  ['Product', ['User research', 'Usability testing', 'Release management', 'Market research']],
  ['Data & AI', ['Data integration', 'AI assistants and agents', 'Llama 3.3 on Groq', 'Power BI']],
  ['Build', ['Next.js', 'TypeScript', 'Python test automation', 'AWS Lambda', 'Cloudflare']],
]
