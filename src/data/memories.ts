export type MemoryItem = {
  title: string
  subtitle: string
  description: string
  tags: string[]
  link?: string
  color?: string
}

export const MEMORIES: MemoryItem[] = [
  {
    title: 'First Line of Code',
    subtitle: 'Curiosity sparked',
    description: 'The moment syntax turned to meaning — the first program that printed possibility.',
    tags: ['beginnings', 'coding', 'curiosity'],
    color: '#8B5CF6',
  },
  {
    title: 'A Quiet Breakthrough',
    subtitle: 'The bug that taught patience',
    description: 'A whole evening of errors, then a stillness as the solution arrived as if whispered.',
    tags: ['debugging', 'resilience'],
  },
  {
    title: 'Shared Knowledge',
    subtitle: 'Teaching a friend',
    description: 'Explaining a concept to someone else revealed how much had been learned — and how much remained.',
    tags: ['mentorship', 'communication'],
  },
  {
    title: 'The Flow State',
    subtitle: 'Hours became minutes',
    description: 'Deep focus where thoughts and tools aligned. The work felt like music.',
    tags: ['focus', 'flow'],
  },
  {
    title: 'Release Day',
    subtitle: 'Hitting deploy',
    description: 'A small tremor of fear, then the glow of seeing others use what was once only an idea.',
    tags: ['shipping', 'impact'],
    link: 'https://example.com/project',
  },
  {
    title: 'The Mentor’s Advice',
    subtitle: 'One sentence, lasting years',
    description: '“Build with kindness.” It changed the way code was written, reviewed, and shared.',
    tags: ['wisdom', 'guidance'],
  },
  {
    title: 'Failure Reframed',
    subtitle: 'A prototype collapsed',
    description: 'It didn’t work — but the lesson became a foundation stone for the next success.',
    tags: ['learning', 'prototype'],
  },
  {
    title: 'A Team in Rhythm',
    subtitle: 'Sync and trust',
    description: 'Everyone leaning in, listening, building. The product felt inevitable.',
    tags: ['teamwork', 'trust'],
  },
  {
    title: 'Returning to Basics',
    subtitle: 'Re-reading the docs',
    description: 'Humility in practice: fundamentals revisited with fresh eyes revealed new paths.',
    tags: ['fundamentals', 'craft'],
  },
  {
    title: 'Quiet Pride',
    subtitle: 'A refactor done right',
    description: 'No one noticed — and that was the point. The system ran smoother and clearer.',
    tags: ['refactor', 'quality'],
  },
]
