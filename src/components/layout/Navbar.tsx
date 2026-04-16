type NavbarProps = {
  links?: Array<{ label: string; href: string }>
  resumeHref?: string
}

export default function Navbar({ links, resumeHref = '/resume.pdf' }: NavbarProps) {
  const items = links ?? [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
  ]

  return (
    <header className="border-b border-gray-200">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <a href="#" className="font-semibold tracking-tight">
          Grace
        </a>
        <div className="flex items-center gap-6">
          <ul className="flex gap-6 text-sm text-gray-700">
            {items.map((item) => (
              <li key={item.href}>
                <a className="hover:text-gray-900" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={resumeHref}
            download
            className="hidden rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 sm:inline-flex"
          >
            Download résumé
          </a>
        </div>
      </nav>
    </header>
  )
}