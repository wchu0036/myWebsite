export type ProjectItem = {
  title: string
  description: string
  href?: string
  tags?: string[]
}

export const projects: ProjectItem[] = [
  {
    title: 'Project Name',
    description:
      'A short description of what it does, what you built, and the outcome.',
    href: 'https://example.com',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
]

