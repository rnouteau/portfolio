import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { TagList } from '../components/ui/Tag'
import { EDUCATION, EXPERIENCES, SKILLS } from '../data/experiences'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

const SKILL_GROUPS = ['vision', 'ml', 'engineering', 'web'] as const

export default function Experiences() {
  const lang = useLang()
  const { t } = useTranslation()

  return (
    <>
      <Seo title={t('experiences.title')} description={t('experiences.seoDescription')} />
      <PageHeader
        eyebrow={`./${t('nav.experiences').toLowerCase()}`}
        title={t('experiences.title')}
        intro={t('experiences.intro')}
      />

      {/* Scoreboard-style table: one row per experience. */}
      <section className="py-12">
        <div className="overflow-hidden rounded-xl border-2 border-line-strong">
          <div
            aria-hidden="true"
            className="hidden gap-8 bg-surface px-6 py-3 font-display text-[15px] font-semibold tracking-widest text-ink-muted uppercase md:grid md:grid-cols-[160px_240px_1fr]"
          >
            <span>{t('experiences.period')}</span>
            <span>{t('experiences.company')}</span>
            <span>{t('experiences.what')}</span>
          </div>
          <ul>
            {EXPERIENCES.map((experience) => (
              <li
                key={experience.slug}
                className="border-t-2 border-line-strong first:border-t-0 md:first:border-t-2"
              >
                <Reveal className="grid gap-3 px-6 py-7 md:grid-cols-[160px_240px_1fr] md:gap-8">
                  <span className="font-mono text-[13px] text-accent">
                    {experience.period[lang]}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-display text-3xl leading-none font-bold uppercase">
                      {experience.company}
                    </h2>
                    <span className="text-sm text-ink-muted">
                      {experience.role[lang]} · {experience.place[lang]}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4">
                    <p className="leading-relaxed text-ink-soft">{experience.summary[lang]}</p>
                    {experience.stack.length > 0 && (
                      <TagList items={experience.stack} label={t('common.stack')} />
                    )}
                    {experience.caseStudy && (
                      <Link
                        to={path(lang, 'experiences', experience.slug)}
                        className="inline-flex min-h-11 w-fit items-center font-mono text-[13px] text-accent hover:text-accent-strong"
                      >
                        {t('common.readMore')}
                        <span className="sr-only"> : {experience.company}</span>
                        <span aria-hidden="true" className="ml-2">
                          →
                        </span>
                      </Link>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="education" className="flex flex-col gap-8 py-12">
        <SectionTitle id="education">{t('experiences.education')}</SectionTitle>
        <ul className="flex flex-col">
          {EDUCATION.map((item) => (
            <li
              key={item.school}
              className="grid gap-2 border-t border-line py-6 last:border-b md:grid-cols-[160px_240px_1fr] md:gap-8 md:px-6"
            >
              <span className="font-mono text-[13px] text-accent">{item.period[lang]}</span>
              <span className="font-display text-3xl leading-none font-bold uppercase">
                {item.school}
              </span>
              <span className="text-ink-soft">{item.degree[lang]}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="flex flex-col gap-8 pt-12 pb-24">
        <SectionTitle id="skills">{t('experiences.skills')}</SectionTitle>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group}
              className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
            >
              <h3 className="font-display text-2xl font-bold uppercase">{t(`skills.${group}`)}</h3>
              <TagList items={SKILLS[group][lang]} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
