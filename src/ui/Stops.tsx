import {
  BookOpenCheck,
  CarFront,
  MessagesSquare,
  Columns2,
  CloudCog,
  Landmark,
  Smile,
} from 'lucide-react'

export const stops = [
  {
    icon: BookOpenCheck,
    name: 'Dongfeng Motor',
    work: 'Checking the books',
    where: 'China',
    title: 'Accounting Assistant Intern',
    skill: 'Financial records',
    scene: 'Nora stamps a reconciled ledger at her first desk, beside the archive drawers.',
  },
  {
    icon: CarFront,
    name: 'ECARX',
    work: 'Testing the cockpit',
    where: 'China · Sweden',
    title: 'Senior Product Development Engineer',
    skill: 'Release decisions',
    scene: 'Nora turns the wheel in a Polestar test cockpit as the infotainment diagnostics run.',
  },
  {
    icon: MessagesSquare,
    name: 'Discovery',
    work: 'Listening to students',
    where: 'Australia',
    title: 'Product research · HelloRide & Monash',
    skill: 'User research',
    scene: 'Nora takes notes while the students and advisers at her table trade ideas.',
  },
  {
    icon: Columns2,
    name: 'PathwayIQ',
    work: 'Comparing careers',
    where: 'Australia',
    title: 'Full-stack Developer & Delivery Lead',
    skill: 'Product engineering',
    scene: 'Nora types at a workstation, comparing two careers from a set of 238.',
  },
  {
    icon: CloudCog,
    name: 'Launch',
    work: 'Restoring the AI link',
    where: 'Australia',
    title: 'Release lead · PathwayIQ',
    skill: 'Production delivery',
    scene: 'Nora reroutes the request through a server. Watch the signal travel to the AI service.',
  },
  {
    icon: Landmark,
    name: 'Symphony3',
    work: 'Auditing council pages',
    where: 'Australia',
    title: 'Business Analyst',
    skill: 'AI workflow design',
    scene:
      'Nora inspects the pages flagged for human review by five agents at the council offices.',
  },
  {
    icon: Smile,
    name: 'About',
    work: 'Meet Nora',
    where: 'Melbourne',
    title: 'Profile, badges and side quests',
    skill: 'About me',
    scene: 'Nora waves from her studio, next to a latte, a sleeping cat and a game controller.',
  },
]

export function StopIcon({ level }: { level: number }) {
  const Icon = stops[level].icon
  return <Icon size={22} aria-hidden="true" strokeWidth={1.9} />
}
