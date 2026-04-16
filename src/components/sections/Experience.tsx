import SectionTitle from '../layout/SectionTitle'
import ExperienceCard from '../ui/ExperienceCard'
import { experiences } from '../../data/experience'

export default function Experience() {
  return (
    <section className="py-16" id="experience">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle
          eyebrow="Experience"
          title="Where I’ve worked"
          subtitle="A quick snapshot of roles and highlights."
        />

        <div className="grid gap-6">
          {experiences.map((item) => (
            <ExperienceCard
              key={`${item.company}-${item.role}-${item.start}`}
              company={item.company}
              role={item.role}
              start={item.start}
              end={item.end}
              location={item.location}
              highlights={item.highlights}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

