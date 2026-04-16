export type ExperienceItem = {
  company: string
  role: string
  start: string
  end?: string
  location?: string
  highlights?: string[]
}

export const experiences: ExperienceItem[] = [
  {
    company: 'Company Name',
    role: 'Frontend Developer',
    start: '2025',
    end: 'Present',
    location: 'Remote',
    highlights: [
      'Built reusable UI components with React + TypeScript.',
      'Improved performance and accessibility across core flows.',
    ],
  },
]

