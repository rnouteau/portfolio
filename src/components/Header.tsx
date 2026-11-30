import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink, useLocation } from 'react-router'
import { path, type Section } from '../lib/routes'
import { useLang } from '../lib/useLang'
import { LanguageSwitcher } from './LanguageSwitcher'

const NAV: Section[] = ['projects', 'experiences', 'about', 'contact']

export function Header() {
  const lang = useLang()
  const { t } = useTranslation()
  const { pathname } = useLocation()
  // The mobile menu remembers the page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-11 items-center font-mono text-[13px] transition-colors hover:text-accent ${
      isActive ? 'text-accent' : 'text-ink-muted'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          to={path(lang, 'home')}
          className="font-mono text-[15px] font-bold text-ink hover:text-accent"
        >
          robin.nouteau<span className="text-accent">_</span>
        </Link>

        <nav aria-label={t('nav.main')} className="hidden items-center gap-7 md:flex">
          {NAV.map((section) => (
            <NavLink key={section} to={path(lang, section)} className={linkClass}>
              ./{t(`nav.${section}`).toLowerCase()}
            </NavLink>
          ))}
          <LanguageSwitcher />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            className="inline-flex size-11 items-center justify-center rounded-md border border-line-strong text-ink"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              {open ? (
                <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.8" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.8" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t('nav.main')}
          className="flex flex-col gap-1 border-t border-line px-5 py-4 md:hidden"
        >
          {NAV.map((section) => (
            <NavLink key={section} to={path(lang, section)} className={linkClass}>
              ./{t(`nav.${section}`).toLowerCase()}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
