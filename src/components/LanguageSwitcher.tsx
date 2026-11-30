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
      className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-3 font-mono text-[13px] text-ink-soft transition-colors hover:border-accent hover:text-accent"
    >
      <span className="sr-only">{t('nav.switchLang')}</span>
      <span aria-hidden="true">
        <span className="text-ink">{lang.toUpperCase()}</span>
        <span className="mx-1 text-ink-muted">/</span>
        {other.toUpperCase()}
      </span>
    </Link>
  )
}
