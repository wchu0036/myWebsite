import SectionTitle from '../layout/SectionTitle'
import ProjectCard from '../ui/ProjectCard'
import { projects } from '../../data/projects'

export default function Projects() {
  return (
    <section className="py-16" id="projects">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          subtitle="A few things I’ve enjoyed building."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              description={project.description}
              href={project.href}
              tags={project.tags}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

