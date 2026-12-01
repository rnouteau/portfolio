import { useTranslation } from 'react-i18next'
import { ContactLinks } from './ContactLinks'
import { Container } from './ui/Section'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-line bg-band">
      <Container className="flex flex-col gap-6 py-12">
        <ContactLinks />
        <p className="text-xs text-ink-muted">
          © {YEAR} Robin Nouteau · {t('footer.built')}
        </p>
      </Container>
    </footer>
  )
}
