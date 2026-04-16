export type ProjectCardProps = {
  title: string
  description: string
  href?: string
  tags?: string[]
}

export default function ProjectCard({
  title,
  description,
  href,
  tags,
}: ProjectCardProps) {
  const Wrapper = href ? 'a' : 'div'

  return (
    <Wrapper
      {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
      className={[
        'block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm',
        href ? 'transition hover:-translate-y-0.5 hover:shadow-md' : '',
      ].join(' ')}
    >
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>

      {tags?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </Wrapper>
  )
}

