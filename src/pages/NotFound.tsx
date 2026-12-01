import { useTranslation } from 'react-i18next'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/ButtonLink'
import { Container } from '../components/ui/Section'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

export default function NotFound() {
  const lang = useLang()
  const { t } = useTranslation()
  return (
    <Container className="flex flex-col items-start gap-6 py-32">
      <Seo title={t('notFound.title')} description={t('notFound.text')} />
      <meta name="robots" content="noindex" />
      <p className="text-gradient text-sm font-bold">404 · out</p>
      <h1 className="font-display text-7xl leading-none font-bold uppercase md:text-9xl">
        {t('notFound.title')}
      </h1>
      <p className="text-lg text-ink-soft">{t('notFound.text')}</p>
      <ButtonLink to={path(lang, 'home')}>{t('notFound.home')}</ButtonLink>
    </Container>
  )
}
