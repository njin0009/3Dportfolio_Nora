import { BookOpenCheck, CarFront, MessagesSquare, Columns2, CloudCog, Landmark } from 'lucide-react'

export const stops = [
  {
    icon: BookOpenCheck,
    name: 'Dongfeng Motor',
    work: 'Checking the books',
    skill: 'Financial records',
    scene: 'Nora stamps a reconciled ledger at her first desk, beside the archive drawers.',
  },
  {
    icon: CarFront,
    name: 'ECARX',
    work: 'Testing the cockpit',
    skill: 'Release decisions',
    scene: 'Nora turns the wheel in a Polestar test cockpit as the infotainment diagnostics run.',
  },
  {
    icon: MessagesSquare,
    name: 'Discovery',
    work: 'Listening to students',
    skill: 'User research',
    scene: 'Nora takes notes while the students and advisers at her table trade ideas.',
  },
  {
    icon: Columns2,
    name: 'PathwayIQ',
    work: 'Comparing careers',
    skill: 'Product engineering',
    scene: 'Nora types at a workstation, comparing two careers from a set of 238.',
  },
  {
    icon: CloudCog,
    name: 'Launch',
    work: 'Restoring the AI link',
    skill: 'Production delivery',
    scene: 'Nora reroutes the request through a server. Watch the signal travel to the AI service.',
  },
  {
    icon: Landmark,
    name: 'Symphony3',
    work: 'Auditing council pages',
    skill: 'AI workflow design',
    scene:
      'Nora inspects the pages flagged for human review by five agents at the council offices.',
  },
]

export function StopIcon({ level }: { level: number }) {
  const Icon = stops[level].icon
  return <Icon size={22} aria-hidden="true" strokeWidth={1.9} />
}
