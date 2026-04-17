export type ProjectItem = {
  title: string
  description: string
  href?: string
  tags?: string[]
}

export const projects: ProjectItem[] = [
  {
    title: 'MGA Website Redevelopment',
    description:
      'Redeveloped and optimised a large-scale student association website by building reusable templates and delivering 50+ responsive pages, reducing page build time by ~40% and improving usability across key user flows.',
    href: 'https://(add-your-link-here)',
    tags: ['HTML', 'CSS', 'JavaScript', 'CMS', 'Responsive Design'],
  },
  {
    title: 'SignMates – Auslan Learning Platform',
    description:
      'Designed and developed an interactive web application to help primary school students learn Auslan, featuring intuitive learning flows and engaging UI. Built with React and integrated with a Django REST API, with deployment on Azure for scalable access.',
    href: 'https://(add-your-link-here)',
    tags: ['React', 'TypeScript', 'Django', 'REST API', 'Azure'],
  },
  {
    title: 'SilverWellness – Health Content Platform',
    description:
      'Developed a health-focused web platform for elderly users, focusing on accessibility and simple user experience. Implemented Firestore-based data storage and structured content delivery to support scalable and user-friendly health information sharing.',
    href: 'https://(add-your-link-here)',
    tags: ['Vue', 'Firebase', 'Firestore', 'UX Design', 'Accessibility'],
  },
];

