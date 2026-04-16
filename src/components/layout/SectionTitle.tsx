type SectionTitleProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  id?: string
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  id,
}: SectionTitleProps) {
  return (
    <div className="mb-8" id={id}>
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 text-gray-600">{subtitle}</p> : null}
    </div>
  )
}

