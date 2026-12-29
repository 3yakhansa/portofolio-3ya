import { project } from './data.js'

const shot = (file, alt) => ({ src: `./projects/${file}.webp`, alt })

// `card` is what the morph card shows; everything else appears under "Project details".
// Keep card.synopsis under about 110 characters so it fits in three lines on phones.
export const projects = [
  {
    ...project,
    card: {
      title: 'Trust & Sons',
      author: 'AI mockup and sales summaries',
      synopsis: 'AI services that turn raw product photos into catalog mockups and write daily sales summaries.',
      stats: [
        { value: '~20 s', label: 'Per mockup' },
        { value: '3', label: 'Image tools' },
        { value: 'Gemini', label: 'Summaries' },
      ],
    },
    shots: [
      shot('mockup', 'AI Mockup Generator: raw product photo to catalog photo'),
      shot('summary', 'AI daily sales summary'),
    ],
  },
  {
    title: 'MBTI-Based Recommendation Website',
    role: 'My part: the test flow and the test interface',
    card: {
      title: 'KarirMatch',
      author: 'MBTI recommendations',
      synopsis: 'Students pick their MBTI type, take a short interest test and get major and career suggestions.',
      stats: [
        { value: '16', label: 'MBTI types' },
        { value: '4', label: 'Steps' },
        { value: 'UI + logic', label: 'My part' },
      ],
    },
    points: [
      'Set up the test flow: pick one of 16 MBTI types, see early suggestions, take the interest test, then get the result.',
      'Built the interface for the testing section.',
      'Students who do not know their type yet can first take the free test at 16personalities.com.',
    ],
    challenge: 'Writing questions that take only a short time to answer, so students do not lose focus.',
    solution: 'The interest test is 12 short statements, each answered on a scale of 1 to 5.',
    shots: [
      shot('test', 'Test interface: choosing an MBTI type'),
      shot('result', 'Result dashboard (sample data)'),
    ],
    repo: 'https://github.com/ajivakuliah/KomasYoubrikmaihart',
    tags: ['HTML', 'CSS', 'JavaScript', 'Assessment Flow Logic', 'UI Development'],
  },
]
