type FooterProps = {
  name?: string
  links?: Array<{ label: string; href: string }>
}

export default function Footer({ name = 'Grace Chung', links }: FooterProps) {
  const year = new Date().getFullYear()
  const items =
    links ??
    [
      { label: 'Email', href: 'mailto:hello@example.com' },
      { label: 'GitHub', href: 'https://github.com/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    ]

  return (
    <footer className="mt-16 border-t border-gray-200">
      <div className="mx-auto flex max-w-4xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-gray-600">
          © {year} {name}
        </p>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {items.map((item) => (
            <li key={item.href}>
              <a
                className="text-gray-600 hover:text-gray-900"
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

