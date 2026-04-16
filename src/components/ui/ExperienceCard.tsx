export type ExperienceCardProps = {
  company: string
  role: string
  start: string
  end?: string
  location?: string
  highlights?: string[]
}

export default function ExperienceCard({
  company,
  role,
  start,
  end,
  location,
  highlights,
}: ExperienceCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{role}</h3>
          <p className="text-sm text-gray-600">{company}</p>
        </div>
        <p className="text-sm text-gray-500">
          {start}
          {end ? ` — ${end}` : ''}
        </p>
      </header>

      {location ? <p className="mt-2 text-sm text-gray-500">{location}</p> : null}

      {highlights?.length ? (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-gray-700">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </article>
  )
}

