import { useTranslation } from 'react-i18next'
import { ContactLinks } from './ContactLinks'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:px-8">
        <ContactLinks />
        <p className="font-mono text-xs text-ink-muted">
          © {YEAR} Robin Nouteau · {t('footer.built')}
        </p>
      </div>
    </footer>
  )
}
