/** A one-page PDF made from the site's own résumé content. */
export const RESUME = './Nora-Jin-Resume.pdf'

export const profile = {
  name: 'Nora Jin',
  chinese: '金诺',
  city: 'Melbourne, Australia',
  email: 'nuojin01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/norajin-it',
  github: 'https://github.com/njin0009',
}
type Link = [string, string]
export type Story = {
  title: string
  role: string
  image: string
  intro: string
  sections: [string, string][]
  skills: string[]
  links?: Link[]
}
export const projects: Story[] = [
  {
    title: 'PathwayIQ',
    role: 'Full-stack developer & delivery lead · Monash University',
    image: 'pathwayiq.png',
    intro:
      'What could a Victorian high school student learn about 238 careers in a single lunch break?',
    sections: [
      [
        'Listening first',
        'We talked to students, teachers and careers advisers about choosing between TAFE, apprenticeships and university. Around 60 people took part in interviews, surveys and usability tests across three iterations.',
      ],
      [
        'From raw data to a shortlist',
        'Our data team matched government datasets using ANZSCO occupation codes. I built the quiz, exploration, comparison and report screens, integrated the career data and added an AI assistant. I also managed releases for our team of five.',
      ],
      [
        'A real launch',
        'We launched at the Monash Expo. Students could compare salaries, skills shortages and potential AI impact without creating an account. Results stayed in the session. Where growth data was missing, we showed “Unknown”.',
      ],
      [
        'What I would change',
        'I’d show exactly how we calculated each AI exposure rating, especially where we had to use a rule of thumb. A student should be able to question the recommendation.',
      ],
    ],
    skills: ['Next.js', 'TypeScript', 'AWS Lambda', 'Llama 3.3', 'Groq'],
    links: [
      ['Live product', 'https://iteration3.pathwayiq.me/'],
      ['Code', profile.github + '/TheTuringLab_mainProject_pathwayiq'],
      ['Team journal', 'https://theturinglab-team.pages.dev/'],
      [
        'Promo video',
        'https://drive.google.com/file/d/1dThERfuwrqktVjlLoYlvMIriqnuhFM-b/view?usp=sharing',
      ],
    ],
  },
  {
    title: 'Council migration',
    role: 'Business analyst · Symphony3',
    image: 'v4-1.jpg',
    intro:
      'A crawler had finished its job on three council websites. Whole pages were still missing.',
    sections: [
      [
        'Accounting for every page',
        'I traced the gaps to redirect loops, duplicate content and restricted pages. I designed a browser fallback for content the crawler couldn’t read, with a record of every unresolved page.',
      ],
      [
        'Where people step in',
        'I designed a five-agent pipeline to sort the pages by difficulty. Straightforward cases can continue automatically. The hardest ones go to a person for review.',
      ],
      [
        'A second prototype',
        'I also prototyped generating Confluence pages through its API to cut down on repetitive documentation work.',
      ],
    ],
    skills: ['AI agents', 'Data migration', 'Confluence API'],
    links: [
      ['Migration demo', 'https://agents-for-migration-of-symphony3.nuojin01.workers.dev/'],
      ['Confluence demo', 'https://emergencydashboard-conflunceauto.nuojin01.workers.dev/'],
    ],
  },
  {
    title: 'GlowCheck',
    role: 'Backend developer · UV Aware',
    image: 'glowcheck-uv-aware.png',
    intro: 'Is it a good time to head outside? A UV reading on its own can be hard to interpret.',
    sections: [
      [
        'From weather to action',
        'I turned live weather data into sun protection advice for young people. The app pairs the UV index with practical steps for the day.',
      ],
      [
        'Behind the forecast',
        'I built a serverless pipeline with Node.js and AWS Lambda, storing data in S3 for analysis with Athena. Backend responses came in under 200 milliseconds.',
      ],
    ],
    skills: ['AWS Lambda', 'S3', 'Athena', 'Node.js'],
  },
  {
    title: 'StudyCouch',
    role: 'Full-stack development · Education',
    image: 'studycouch.png',
    intro: 'A shared place for students to learn together.',
    sections: [
      [
        'Designing both sides',
        'I mapped the steps students take through the product, organised its information and worked on both the interface and the data model behind the collaboration features.',
      ],
    ],
    skills: ['Full-stack development', 'UX flows', 'Data modelling'],
    links: [
      ['Visit StudyCouch', 'https://rubystudycouch.pages.dev/'],
      ['Code', profile.github + '/Rubystudycouch'],
    ],
  },
  {
    title: 'Cloud pose recognition',
    role: 'Cloud engineering · 2025',
    image: 'v4.jpg',
    intro: 'What happens when a computer vision model has to run beyond a single machine?',
    sections: [
      [
        'From model to service',
        'I packaged pose recognition in Docker and used Kubernetes to deploy and test the workload in the cloud. It gave me hands-on experience with how applications scale.',
      ],
    ],
    skills: ['Docker', 'Kubernetes', 'Computer vision'],
  },
]
