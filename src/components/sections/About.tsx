import SectionTitle from '../layout/SectionTitle'

type AboutProps = {
  blurb?: string
}

export default function About({
  blurb = `I’m a frontend developer who enjoys building accessible, polished interfaces and thoughtful design systems.`,
}: AboutProps) {
  return (
    <section className="py-16" id="about">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="About" title="A little bit about me" />
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700">{blurb}</p>
        </div>
      </div>
    </section>
  )
}

