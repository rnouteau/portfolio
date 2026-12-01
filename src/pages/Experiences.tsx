import { useTranslation } from 'react-i18next'
import { ExperienceCard } from '../components/ExperienceCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { Section } from '../components/ui/Section'
import { TagList } from '../components/ui/Tag'
import { EDUCATION, EXPERIENCES, SKILLS, SPOKEN } from '../data/experiences'
import { useLang } from '../lib/useLang'

const SKILL_GROUPS = ['ml', 'data', 'llm', 'languages', 'tools'] as const

export default function Experiences() {
  const lang = useLang()
  const { t } = useTranslation()

  return (
    <>
      <Seo title={t('experiences.title')} description={t('experiences.seoDescription')} />
      <PageHeader title={t('experiences.title')} intro={t('experiences.intro')} tone="experience" />

      <Section>
        <ul className="flex flex-col gap-5">
          {EXPERIENCES.map((experience, index) => (
            <li key={experience.slug}>
              <Reveal delay={index * 0.08}>
                <ExperienceCard experience={experience} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="education" alt>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionTitle id="education">{t('experiences.education')}</SectionTitle>
            {EDUCATION.map((item) => (
              <div
                key={item.school}
                className="flex flex-col gap-1 rounded-2xl border border-line bg-surface p-6"
              >
                <span className="text-sm font-semibold text-sky">{item.period[lang]}</span>
                <span className="font-display text-3xl leading-none font-bold uppercase">
                  {item.school}
                </span>
                <span className="text-ink-soft">{item.degree[lang]}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-4xl leading-none font-bold uppercase md:text-5xl">
              {t('experiences.spoken')}
            </h2>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <TagList items={SPOKEN[lang]} tone="experience" />
            </div>
          </div>
        </div>
      </Section>

      <Section labelledBy="skills">
        <div className="flex flex-col gap-8">
          <SectionTitle id="skills">{t('experiences.skills')}</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal key={group} delay={index * 0.05}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong">
                  <h3 className="font-display text-2xl font-bold uppercase">
                    {t(`skills.${group}`)}
                  </h3>
                  <TagList items={SKILLS[group][lang]} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
