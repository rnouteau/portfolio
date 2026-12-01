import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Domains } from '../components/Domains'
import { ExperienceCard } from '../components/ExperienceCard'
import { Hero } from '../components/Hero'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { StatsBand } from '../components/StatsBand'
import { Arrow, ButtonLink } from '../components/ui/ButtonLink'
import { SectionTitle } from '../components/ui/Headings'
import { Container, Section } from '../components/ui/Section'
import { EXPERIENCES } from '../data/experiences'
import { PROJECTS } from '../data/projects'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'

function SeeAll({ to, label, className }: { to: string; label: string; className: string }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold ${className}`}
    >
      {label} <Arrow />
    </Link>
  )
}

export default function Home() {
  const lang = useLang()
  const { t } = useTranslation()
  const featured = PROJECTS.filter((project) => project.featured)

  return (
    <>
      <Seo title={t('home.seoTitle')} description={t('home.seoDescription')} />
      <Hero />

      <Section labelledBy="home-domains" alt>
        <div className="flex flex-col gap-8">
          <SectionTitle id="home-domains">{t('home.domainsTitle')}</SectionTitle>
          <Domains />
        </div>
      </Section>

      <Section labelledBy="home-stats">
        <div className="flex flex-col gap-8">
          <SectionTitle id="home-stats">{t('home.statsTitle')}</SectionTitle>
          <Reveal>
            <StatsBand />
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="home-projects" alt>
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle id="home-projects">{t('home.featuredProjects')}</SectionTitle>
            <SeeAll
              to={path(lang, 'projects')}
              label={t('home.allProjects')}
              className="text-accent"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section labelledBy="home-xp">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle id="home-xp">{t('home.featuredExperiences')}</SectionTitle>
            <SeeAll
              to={path(lang, 'experiences')}
              label={t('home.allExperiences')}
              className="text-sky"
            />
          </div>
          <div className="flex flex-col gap-4">
            {EXPERIENCES.map((experience, index) => (
              <Reveal key={experience.slug} delay={index * 0.08}>
                <ExperienceCard experience={experience} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Container className="pb-20">
        <Reveal>
          <section className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-linear-to-br from-accent/30 to-sky/30 blur-3xl"
            />
            <div className="relative flex flex-col gap-6">
              <h2 className="font-display text-5xl leading-none font-bold uppercase md:text-7xl">
                {t('home.ctaTitle')}
              </h2>
              <p className="max-w-xl text-lg text-ink-soft">{t('home.ctaText')}</p>
              <div>
                <ButtonLink to={path(lang, 'contact')}>{t('common.contactMe')}</ButtonLink>
              </div>
            </div>
          </section>
        </Reveal>
      </Container>
    </>
  )
}
