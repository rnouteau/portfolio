import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { rememberLang, switchLang } from '../lib/routes'
import { useLang } from '../lib/useLang'

/** Toggles between French and English while staying on the same page. */
export function LanguageSwitcher() {
  const lang = useLang()
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const other = lang === 'fr' ? 'en' : 'fr'

  return (
    <Link
      to={switchLang(pathname, other)}
      onClick={() => rememberLang(other)}
      hrefLang={other}
      lang={other}
      title={t('nav.switchLang')}
      className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-4 text-[13px] font-semibold text-ink-soft transition-colors hover:border-ink-muted hover:text-ink"
    >
      <span className="sr-only">{t('nav.switchLang')}</span>
      <span aria-hidden="true">
        <span className="text-ink">{lang.toUpperCase()}</span>
        <span className="mx-1.5 text-ink-muted">/</span>
        {other.toUpperCase()}
      </span>
    </Link>
  )
}
