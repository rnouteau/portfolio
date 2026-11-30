import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { CourtVisual } from '../components/CourtVisual'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { StatsBand } from '../components/StatsBand'
import { ButtonLink } from '../components/ui/ButtonLink'
import { Eyebrow, SectionTitle } from '../components/ui/Headings'
import { EXPERIENCES } from '../data/experiences'
import { PROJECTS } from '../data/projects'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

export default function Home() {
  const lang = useLang()
  const { t } = useTranslation()
  const featured = PROJECTS.filter((project) => project.featured)
  const detailed = EXPERIENCES.filter((experience) => experience.caseStudy)

  return (
    <>
      <Seo title={t('home.seoTitle')} description={t('home.seoDescription')} />

      <section className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-7">
          <p className="flex items-center gap-2.5 font-mono text-[13px] text-accent">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {t('common.available')}
          </p>
          <h1 className="font-display text-7xl leading-[0.88] font-bold uppercase md:text-8xl xl:text-9xl">
            {t('home.title')}
            <span className="mt-3 block text-4xl leading-none text-ink-muted normal-case md:text-5xl">
              {t('home.tagline')}
            </span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-ink-soft">{t('home.intro')}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={path(lang, 'projects')}>{t('common.seeProjects')}</ButtonLink>
            <ButtonLink to={path(lang, 'contact')} variant="secondary">
              {t('common.contactMe')}
            </ButtonLink>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <CourtVisual />
        </div>
      </section>

      <Reveal>
        <StatsBand />
      </Reveal>

      <section aria-labelledby="home-projects" className="flex flex-col gap-8 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <Eyebrow>01</Eyebrow>
            <SectionTitle id="home-projects">{t('home.featuredProjects')}</SectionTitle>
          </div>
          <Link
            to={path(lang, 'projects')}
            className="inline-flex min-h-11 items-center font-mono text-[13px] text-ink-muted hover:text-accent"
          >
            {t('home.allProjects')} →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="home-xp" className="flex flex-col gap-8 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <Eyebrow>02</Eyebrow>
            <SectionTitle id="home-xp">{t('home.featuredExperiences')}</SectionTitle>
          </div>
          <Link
            to={path(lang, 'experiences')}
            className="inline-flex min-h-11 items-center font-mono text-[13px] text-ink-muted hover:text-accent"
          >
            {t('home.allExperiences')} →
          </Link>
        </div>
        <ul className="flex flex-col">
          {detailed.map((experience) => (
            <li key={experience.slug} className="border-t border-line last:border-b">
              <Link
                to={path(lang, 'experiences', experience.slug)}
                className="group grid gap-2 py-7 md:grid-cols-[180px_1fr_auto] md:items-baseline md:gap-8"
              >
                <span className="font-mono text-[13px] text-accent">{experience.period[lang]}</span>
                <span className="flex flex-col gap-1">
                  <span className="font-display text-3xl font-bold uppercase group-hover:text-accent">
                    {experience.company}
                  </span>
                  <span className="text-ink-soft">{experience.role[lang]}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-[13px] text-ink-muted group-hover:text-accent"
                >
                  {t('common.readMore')} →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Reveal>
        <section className="mb-24 flex flex-col gap-6 rounded-xl border border-line bg-surface p-8 md:p-12">
          <h2 className="font-display text-5xl leading-none font-bold uppercase md:text-7xl">
            {t('home.ctaTitle')}
          </h2>
          <p className="max-w-xl text-lg text-ink-soft">{t('home.ctaText')}</p>
          <div>
            <ButtonLink to={path(lang, 'contact')}>{t('common.contactMe')}</ButtonLink>
          </div>
        </section>
      </Reveal>
    </>
  )
}
