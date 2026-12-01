import { m } from 'motion/react'
import { Suspense, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, Outlet, useLocation, useParams } from 'react-router'
import { isLang, preferredLang, rememberLang } from '../lib/routes'
import { Footer } from './Footer'
import { Header } from './Header'

/** Shell for every /:lang/* page: syncs the language, renders header, page and footer. */
export function LangLayout() {
  const { lang } = useParams()
  const { pathname } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    if (!isLang(lang)) return
    if (i18n.language !== lang) void i18n.changeLanguage(lang)
    document.documentElement.lang = lang
    rememberLang(lang)
  }, [lang, i18n])

  // New page → back to the top (keeps #anchors working).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  if (!isLang(lang)) return <Navigate to={`/${preferredLang()}`} replace />

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a
        href="#content"
        className="sr-only z-50 rounded bg-accent px-4 py-2 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t('nav.skip')}
      </a>
      <Header />
      <m.main
        id="content"
        key={pathname}
        className="w-full flex-1"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Outlet />
        </Suspense>
      </m.main>
      <Footer />
    </div>
  )
}

/** "/" → "/fr" or "/en" depending on the visitor. */
export function RootRedirect() {
  return <Navigate to={`/${preferredLang()}`} replace />
}
