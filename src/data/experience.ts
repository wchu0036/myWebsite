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
    company: 'Monash Graduate Association',
    role: 'Junior Frontend Developer',
    start: 'Sep 2024',
    end: 'Aug 2025',
    location: 'Clayton, VIC',
    highlights: [
      'Developed 50+ website pages using HTML, CSS, and JavaScript, reducing page build time by ~40%.',
      'Translated stakeholder requirements into functional web pages, supporting efficient content delivery.',
      'Debugged and resolved frontend issues using browser dev tools and GitHub workflows.',
      'Produced documentation to support non-technical staff in maintaining website content.',
    ],
  },
  {
    company: 'K-Sky Limited',
    role: 'Frontend Developer',
    start: 'Mar 2022',
    end: 'Jun 2023',
    location: 'Hong Kong',
    highlights: [
      'Built TypeScript-based CRM UI components integrated with REST APIs.',
      'Investigated and resolved system defects across environments, improving production stability.',
      'Collaborated with QA and backend teams to improve system workflows and deployment reliability.',
    ],
  },
  {
    company: 'K-Sky Limited',
    role: 'UI/UX Designer',
    start: 'Jul 2020',
    end: 'Mar 2022',
    location: 'Hong Kong',
    highlights: [
      'Analysed user workflows and improved task efficiency by ~15%.',
      'Created prototypes and specifications to align design with business requirements.',
      'Reduced development rework by translating user needs into structured design outputs.',
    ],
  },
];

