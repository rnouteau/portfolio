import { useTranslation } from 'react-i18next'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { ButtonLink } from '../components/ui/ButtonLink'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { Section } from '../components/ui/Section'
import { SITE } from '../data/site'
import { asset } from '../lib/asset'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

const PRINCIPLES = [
  { title: 'about.how1Title', text: 'about.how1', color: 'text-accent', bg: 'from-accent/20' },
  { title: 'about.how2Title', text: 'about.how2', color: 'text-sky', bg: 'from-sky/20' },
  { title: 'about.how3Title', text: 'about.how3', color: 'text-accent', bg: 'from-accent/20' },
] as const

export default function About() {
  const lang = useLang()
  const { t } = useTranslation()

  return (
    <>
      <Seo title={t('about.title')} description={t('about.seoDescription')} />
      <PageHeader title={t('about.title')} />

      <Section>
        <div className="grid items-start gap-12 md:grid-cols-[auto_1fr]">
          <div className="relative mx-auto w-fit md:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[1.75rem] bg-linear-to-br from-accent to-sky opacity-70 blur-sm"
            />
            <picture>
              <source srcSet={asset(SITE.photo.webp)} type="image/webp" />
              <img
                src={asset(SITE.photo.jpg)}
                alt={t('home.photoAlt')}
                width={264}
                height={396}
                loading="lazy"
                className="relative w-52 rounded-3xl border-4 border-canvas object-cover md:w-60"
              />
            </picture>
          </div>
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
        </div>
      </Section>

      <Section labelledBy="how" alt>
        <div className="flex flex-col gap-8">
          <SectionTitle id="how">{t('about.howTitle')}</SectionTitle>
          <div className="grid gap-5 md:grid-cols-3">
            {PRINCIPLES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div
                  className={`flex h-full flex-col gap-3 rounded-2xl border border-line bg-linear-to-b ${item.bg} to-surface to-60% p-7 transition duration-300 hover:-translate-y-1`}
                >
                  <h3
                    className={`font-display text-3xl leading-none font-bold uppercase ${item.color}`}
                  >
                    {t(item.title)}
                  </h3>
                  <p className="leading-relaxed text-ink-soft">{t(item.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="else">
        <div className="flex flex-col gap-6">
          <SectionTitle id="else">{t('about.elseTitle')}</SectionTitle>
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{t('about.else')}</p>
        </div>
      </Section>
    </>
  )
}
