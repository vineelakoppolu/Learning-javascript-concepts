import { useState, type SVGProps } from 'react'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Shop', href: '#' },
  { label: 'Collections', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Contact', href: '#' },
] as const

function IconSearch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <circle cx="11" cy="11" r="7" strokeWidth="1.75" />
      <path d="M20 20l-3.2-3.2" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconCart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path
        d="M6 7h15l-1.5 9H7.5L6 7z"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M6 7 5 3H2" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="9.5" cy="19" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="19" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden {...props}>
      <path d="M6 6l12 12M18 6L6 18" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-surface)]">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-8 lg:px-12">
        <a
          href="#"
          className="shrink-0 text-lg font-semibold tracking-[0.08em] text-[var(--color-ink)] sm:text-xl"
        >
          SHOP
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Primary"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[15px] font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="rounded-md p-2 text-[var(--color-ink)] transition-colors hover:bg-black/[0.04]"
            aria-label="Search"
          >
            <IconSearch className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="rounded-md p-2 text-[var(--color-ink)] transition-colors hover:bg-black/[0.04]"
            aria-label="Cart"
          >
            <IconCart className="h-6 w-6" />
          </button>
          <button
            type="button"
            className="rounded-md p-2 text-[var(--color-ink)] transition-colors hover:bg-black/[0.04] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? (
              <IconClose className="h-6 w-6" />
            ) : (
              <IconMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-[var(--color-line)] bg-[var(--color-surface)] lg:hidden"
        >
          <nav className="mx-auto flex max-w-[1440px] flex-col px-4 py-4 sm:px-8" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="border-b border-[var(--color-line)] py-3 text-base font-medium text-[var(--color-ink)] last:border-b-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
