type HeroProps = {
  name?: string
  headline?: string
  subheadline?: string
  resumeHref?: string
}

export default function Hero({
  name = 'Grace Chung',
  headline = 'Frontend Developer',
  subheadline = 'I build user-focused web applications and enjoy bridging design, business needs, and development to create meaningful digital experiences.',
  resumeHref = '/resume.pdf',
}: HeroProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
          {headline}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          {name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-gray-600">{subheadline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
          >
            View projects
          </a>
          <a
            href={resumeHref}
            download
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
          >
            Download résumé
          </a>
        </div>
      </div>
    </section>
  )
}

