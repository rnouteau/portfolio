import { useTranslation } from 'react-i18next'
import { ContactForm } from '../components/ContactForm'
import { ContactLinks } from '../components/ContactLinks'
import { Seo } from '../components/Seo'
import { PageHeader } from '../components/ui/Headings'

export default function Contact() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('contact.title')} description={t('contact.seoDescription')} />
      <PageHeader eyebrow="./contact" title={t('contact.title')} intro={t('contact.intro')} />
      <section className="grid gap-12 py-12 pb-24 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ContactForm />
        <div className="flex flex-col gap-4">
          <h2 className="font-mono text-[13px] text-accent">{t('contact.direct')}</h2>
          <ContactLinks vertical />
        </div>
      </section>
    </>
  )
}
