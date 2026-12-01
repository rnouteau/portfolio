import { useTranslation } from 'react-i18next'
import { ContactForm } from '../components/ContactForm'
import { ContactLinks } from '../components/ContactLinks'
import { Seo } from '../components/Seo'
import { PageHeader } from '../components/ui/Headings'
import { Section } from '../components/ui/Section'

export default function Contact() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('contact.title')} description={t('contact.seoDescription')} />
      <PageHeader title={t('contact.title')} intro={t('contact.intro')} />
      <Section>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <ContactForm />
          <div className="flex flex-col gap-4">
            <h2 className="text-gradient text-sm font-bold tracking-wide uppercase">
              {t('contact.direct')}
            </h2>
            <ContactLinks vertical />
          </div>
        </div>
      </Section>
    </>
  )
}
