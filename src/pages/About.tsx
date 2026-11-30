import { useTranslation } from 'react-i18next'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/ButtonLink'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { Placeholder } from '../components/ui/Placeholder'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

const PRINCIPLES = [
  { title: 'about.how1Title', text: 'about.how1' },
  { title: 'about.how2Title', text: 'about.how2' },
  { title: 'about.how3Title', text: 'about.how3' },
] as const

export default function About() {
  const lang = useLang()
  const { t } = useTranslation()

  return (
    <>
      <Seo title={t('about.title')} description={t('about.seoDescription')} />
      <PageHeader eyebrow={`./${t('nav.about').toLowerCase()}`} title={t('about.title')} />

      <section className="grid gap-12 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        {/* TODO(Robin): replace with <img src={asset('/photo-robin.jpg')} alt="…" /> */}
        <Placeholder label={t('about.photo')} className="aspect-[4/5] min-h-0" />
        <div className="flex flex-col gap-6">
          <p className="text-2xl leading-snug font-medium text-ink md:text-3xl">
            {t('about.lead')}
          </p>
          <p className="text-lg leading-relaxed text-ink-soft">{t('about.p1')}</p>
          <p className="text-lg leading-relaxed text-ink-soft">{t('about.p2')}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink to={path(lang, 'contact')}>{t('common.contactMe')}</ButtonLink>
            <ButtonLink to={path(lang, 'experiences')} variant="secondary">
              {t('nav.experiences')}
            </ButtonLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="flex flex-col gap-8 py-12">
        <SectionTitle id="how">{t('about.howTitle')}</SectionTitle>
        <div className="grid gap-5 md:grid-cols-3">
          {PRINCIPLES.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-7">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-3xl leading-none font-bold uppercase">
                  {t(item.title)}
                </h3>
                <p className="leading-relaxed text-ink-soft">{t(item.text)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="else" className="flex flex-col gap-6 pt-12 pb-24">
        <SectionTitle id="else">{t('about.elseTitle')}</SectionTitle>
        <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{t('about.else')}</p>
      </section>
    </>
  )
}
