import { projects, type Story } from './portfolio'

type Choice = [label: string, response: string]
export type Post = [title: string, org: string, when: string]
export type Star = { situation: string; task: string; action: string; result: string }
type Chapter = {
  name: string
  setting: string
  title: string
  intro: string
  /** Always visible: where I was, my exact title, when, and what came of it. */
  facts: { where: string; roles: Post[]; result: string }
  /** Situation, task, action, result, built only from the story below. */
  star: Star
  choices: [Choice, Choice]
  story: Story
  bridge: string
}

export const home = {
  name: 'Dongfeng Motor',
  setting: 'Melbourne',
  title: 'Nora Jin',
  intro:
    'Car software releases in China and Sweden, then AI products in Australia. Now looking for business analyst, product owner and analyst roles.',
}

/** The About scene sits after the six chapters. */
export const aboutIsle = {
  name: 'About',
  setting: 'Melbourne',
  title: 'Hi, I’m Nora',
  intro: 'Business analyst who builds. Tap a bubble to meet me.',
}

export const chapters: Chapter[] = [
  {
    name: 'Polestar',
    setting: 'ECARX',
    title: 'Ship or wait?',
    intro:
      'After automating Volvo dashboard tests in Python, I helped set release criteria for Polestar. Teams in China and Sweden disagreed. Where would you start?',
    facts: {
      where: 'China · Gothenburg, Sweden',
      roles: [
        ['Software Engineer', 'iSoftStone', 'Apr 2022 – Jun 2023'],
        ['Senior Product Development Engineer, Testing Center', 'ECARX', 'Jun 2023 – Apr 2024'],
      ],
      result: 'Teams in China and Sweden agreed go/no-go criteria',
    },
    star: {
      situation:
        'Engineers in China and the customer team in Sweden disagreed on when to ship Polestar P417 updates.',
      task: 'Help both sides agree what should block a release before each review.',
      action:
        'I set go/no-go criteria with both teams, assessed the impact of each change, and wrote a technical report plus an executive summary.',
      result:
        'Engineers knew what to retest, executives saw the risk, and both made the call together.',
    },
    choices: [
      [
        'Run more tests',
        'Another test can settle a technical question. Ours was about risk. I helped both teams agree on which issues should block a release.',
      ],
      [
        'Set the criteria',
        'That’s where I started. We agreed on which issues would block a release. I then showed engineers what had changed and executives what was at risk.',
      ],
    ],
    story: {
      title: 'Two teams, one release',
      role: 'Senior Product Development Engineer · ECARX · 2023–24',
      image: 'v3.jpg',
      intro:
        'I knew how to test a dashboard. Deciding whether to ship an update meant learning how other people weighed the same evidence.',
      sections: [
        [
          'On the test bench',
          'At iSoftStone I automated Volvo infotainment tests in Python. Sitting in defect reviews with Volvo and Polestar engineers in Gothenburg taught me how a change in one component could affect the rest of the car.',
        ],
        [
          'At the release review',
          'On Polestar P417, I worked with the engineers in China and the customer team in Sweden to agree on go/no-go criteria before each review. For each change I assessed the impact.',
        ],
        [
          'Two versions of the same facts',
          'Engineers needed to know which behaviour had changed and what to test again. Executives needed to know the risk of shipping. I wrote a technical report and an executive summary so both groups could make the call together.',
        ],
      ],
      skills: ['System testing', 'Release planning', 'Cross-border delivery'],
    },
    bridge: 'In Melbourne, I faced an earlier decision. Who were we building for?',
  },
  {
    name: 'Discovery',
    setting: 'Monash',
    title: 'Who to ask?',
    intro:
      'Around 60 people helped us test PathwayIQ over three iterations. To understand how teenagers choose a career, who would you interview first?',
    facts: {
      where: 'Melbourne, Australia',
      roles: [
        ['Product Marketing Manager Intern', 'HelloRide', 'Nov – Dec 2025'],
        ['Capstone product research', 'Monash University', '2025 – 26'],
      ],
      result: 'Around 60 students, teachers and advisers heard',
    },
    star: {
      situation:
        'Students in Years 10–12 choose between TAFE, an apprenticeship and university, with the facts scattered across government datasets.',
      task: 'Find out who we were really building for before designing a single screen.',
      action:
        'We ran interviews, surveys and usability tests with students, teachers and careers advisers across three iterations.',
      result:
        'Around 60 people took part, and one task kept coming back: weighing two careers side by side.',
    },
    choices: [
      [
        'Students',
        'Students live with the choice. We also spoke to teachers and careers advisers. Across three iterations, around 60 people helped us test our assumptions.',
      ],
      [
        'Advisers',
        'Advisers know the options. Students know what feels confusing. We involved both, along with teachers, in research and testing with around 60 people.',
      ],
    ],
    story: {
      title: 'Before the first screen',
      role: 'Product research · Melbourne · 2025–26',
      image: 'journey.jpg',
      intro:
        'At ECARX I knew who was making the decision. In Australia I had to start by finding out.',
      sections: [
        [
          'An early lesson at HelloRide',
          'During my product marketing internship, I studied potential riders and competitors before recommending how HelloRide could enter the Australian market. The work earned the City of Melbourne NexStar Excellence Award.',
        ],
        [
          'A different kind of choice',
          'At Monash, our team turned to Victorian students in Years 10–12. They had to choose between TAFE, an apprenticeship and university. Pay, job shortages and the possible impact of AI were scattered across government datasets.',
        ],
        [
          'What to build',
          'Around 60 students, teachers and careers advisers took part in interviews, surveys and usability tests. Across three iterations we kept coming back to one task. How could a student weigh two careers side by side?',
        ],
      ],
      skills: ['Interviews', 'Market research', 'Usability testing'],
    },
    bridge: 'We had 238 careers to show them. How many should we recommend?',
  },
  {
    name: 'PathwayIQ',
    setting: 'PathwayIQ',
    title: '238 careers',
    intro:
      'I built the PathwayIQ quiz and comparison tool for Victorian students. At sixteen, would you want one top match or a shortlist you could compare?',
    facts: {
      where: 'Melbourne, Australia',
      roles: [
        ['Full-stack Developer & Delivery Lead', 'PathwayIQ · Monash University', 'Apr – Jul 2026'],
      ],
      result: '238 careers students can compare side by side',
    },
    star: {
      situation:
        'Victorian students in Years 10–12 choose between TAFE, an apprenticeship and university, with pay, shortages and AI impact spread across government datasets.',
      task: 'Build a tool that lets a student weigh careers side by side, in a team of five.',
      action:
        'I built the quiz, career explorer, side-by-side comparison and personal report, integrated the matched dataset and added an AI assistant. Missing growth data shows as “Unknown”.',
      result:
        'Launched at the Monash Expo with 238 careers and no sign-up. Around 60 students, teachers and advisers tested it over three iterations.',
    },
    choices: [
      [
        'One match',
        'One answer feels reassuring, but even government data has gaps. I built a comparison view so students could inspect alternatives and see what we didn’t know.',
      ],
      [
        'A shortlist',
        'I built the quiz, comparison view and personal report. Students could weigh pay and demand side by side. Where growth data was missing, we showed “Unknown”.',
      ],
    ],
    story: {
      title: 'Room to change your mind',
      role: 'Full-stack developer & delivery lead · Monash · 2026',
      image: 'pathwayiq.png',
      intro: 'Each point of light on this chapter’s star map stands for one career in PathwayIQ.',
      sections: [
        [
          'From 238 options to a few',
          'Our data team matched government records using six-digit occupation codes. I integrated their dataset and built a six- or twelve-question quiz, an explorer, a side-by-side comparison and a personal report.',
        ],
        [
          'Letting students question the result',
          'I added an AI assistant for follow-up questions. When growth figures were unavailable, the interface said “Unknown”. I’d like to go further and show exactly how each AI exposure rating was calculated.',
        ],
        [
          'Who owns the answers?',
          'Students could explore without an account. Their results stayed in the session, and we stored no personal data. I also managed releases for our team of five.',
        ],
      ],
      skills: ['Next.js', 'TypeScript', 'Data integration', 'Product delivery'],
      links: projects[0].links,
    },
    bridge: 'Then we deployed the assistant. The browser blocked its requests.',
  },
  {
    name: 'Launch',
    setting: 'PathwayIQ',
    title: 'AI offline',
    intro:
      'I managed releases for our team of five. In production, the browser blocked our AI requests. Would you take the assistant offline or change how it connects?',
    facts: {
      where: 'Melbourne, Australia',
      roles: [
        ['Full-stack Developer & Delivery Lead', 'PathwayIQ · Monash University', 'Apr – Jul 2026'],
      ],
      result: 'Assistant restored and launched at the Monash Expo',
    },
    star: {
      situation: 'In production, the browser blocked the assistant’s calls to the AI service.',
      task: 'Get the assistant answering again before launch without exposing the API key.',
      action:
        'I moved the AI request into a server-side function on AWS Lambda and managed Git and releases for the second and third iterations.',
      result:
        'The assistant worked again, the key stayed on the server, and PathwayIQ launched at the Monash Expo.',
    },
    choices: [
      [
        'Pause the feature',
        'Students could still compare careers without AI. I found a way to restore the assistant too. A server-side function now handles the call and keeps the key private.',
      ],
      [
        'Reroute the call',
        'That was my fix. I moved the AI request into a server-side function. The assistant worked again and the API key stayed out of the browser.',
      ],
    ],
    story: {
      title: 'The assistant went quiet',
      role: 'Release lead · PathwayIQ · 2026',
      image: 'v4.jpg',
      intro:
        'I was responsible for both the assistant students used and the releases that put it in their hands.',
      sections: [
        [
          'Following the request',
          'The browser was blocking direct calls to the AI service in production. I moved that call to a server-side function. The browser could talk to our app, which contacted the model with the API key held on the server.',
        ],
        [
          'Putting it in front of people',
          'I managed Git and releases for the second and third iterations. Our five-person team launched PathwayIQ at the Monash Expo with 238 careers, a working assistant and no sign-up requirement.',
        ],
        [
          'A question that stayed with me',
          'This failure was easy to notice. An assistant that stops answering tells you something is wrong. What happens when a system finishes quietly and leaves work undone?',
        ],
      ],
      skills: ['AWS Lambda', 'Llama 3.3', 'Groq', 'Release management'],
      links: projects[0].links,
    },
    bridge:
      'At Symphony3, a crawler finished its run. Pages were missing from three council websites.',
  },
  {
    name: 'Symphony3',
    setting: 'Symphony3',
    title: 'All clear?',
    intro:
      'I found missing pages on three council sites after the crawler reported success. How would you decide whether the migration was ready?',
    facts: {
      where: 'Melbourne, Australia',
      roles: [['Business Analyst', 'Symphony3', '2026']],
      result: 'Unresolved pages flagged for human review',
    },
    star: {
      situation:
        'A crawler reported success on three council websites, yet whole pages were missing.',
      task: 'Work out whether the migration was really ready to go ahead.',
      action:
        'I traced redirect loops, duplicates and restricted pages, designed a browser fallback, and prototyped five agents that sort pages by difficulty.',
      result: 'Unresolved pages are listed and flagged for a person to review before go-live.',
    },
    choices: [
      [
        'Retry the crawl',
        'A retry can hit the same loop. I designed a fallback and listed unresolved pages for review. As at Polestar, we needed evidence before saying “ready”.',
      ],
      [
        'Audit the gaps',
        'I traced redirect loops, duplicates and restricted pages. My prototype flags unresolved pages for review. Just like at Polestar, “ready” needs evidence.',
      ],
    ],
    story: {
      title: 'What counts as ready?',
      role: 'Business analyst · Symphony3 · 2026',
      image: 'v4-1.jpg',
      intro:
        'At Polestar the disagreement was visible. Here, the software gave us no reason to suspect a problem.',
      sections: [
        [
          'Tracing the gaps',
          'I found redirect loops, duplicate content and pages with restricted access. For pages the crawler couldn’t read, I designed a browser fallback and a list of everything still unresolved.',
        ],
        [
          'Where the automation stops',
          'In my migration prototype, five agents sort pages by difficulty. People review the hardest cases. The record of unresolved pages gives reviewers something concrete to check before a migration goes ahead.',
        ],
        [
          'Back to the release review',
          'A car team, a student and a council all have to live with a decision. My favourite part of building software is finding the evidence they need and putting it where they can use it.',
        ],
      ],
      skills: ['AI agents', 'Data migration', 'Human review'],
      links: projects[1].links,
    },
    bridge: 'What decision are you trying to make easier?',
  },
]

export const islands = [home, ...chapters, aboutIsle]
