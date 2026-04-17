import SectionTitle from '../layout/SectionTitle'

type AboutProps = {
  blurb?: string[],
  blurb2?: string[]
}

export default function About({
  blurb = [
    'I’m a recent Master of IT graduate with experience in frontend development and UI/UX design.',
    'I enjoy turning ideas into practical, user-friendly solutions and have delivered web applications from concept to implementation.',
    'With a background that combines design thinking and technical development, I’m interested in roles where I can contribute to both building and shaping digital products.',
  ],
  blurb2 = [
    'I enjoy working across the full process of building digital products : from understanding user needs, to designing solutions, and implementing them in code.',
    'I’m comfortable collaborating with both technical and non-technical stakeholders, and I value clear communication, structured thinking, and continuous learning.',
  ],
}: AboutProps) {
  return (
    <section className="py-16" id="about">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="About" title="A little bit about me" />
        <div className="prose prose-gray max-w-none">
          <ul className="list-disc space-y-2 pl-5 text-gray-700">
            {blurb.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="mt-12">
          <SectionTitle title="How I work" />
        </div>
        <div className="prose prose-gray max-w-none">
          <ul className="list-disc space-y-2 pl-5 text-gray-700">
            {blurb2.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

