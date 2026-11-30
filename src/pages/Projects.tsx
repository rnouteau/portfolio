import { useTranslation } from 'react-i18next'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  const { t } = useTranslation()
  const withPage = PROJECTS.filter((project) => project.caseStudy)
  const others = PROJECTS.filter((project) => !project.caseStudy)

  return (
    <>
      <Seo title={t('projects.title')} description={t('projects.seoDescription')} />
      <PageHeader
        eyebrow={`./${t('nav.projects').toLowerCase()}`}
        title={t('projects.title')}
        intro={t('projects.intro')}
      />

      <section className="grid gap-5 py-12 md:grid-cols-2">
        {withPage.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <ProjectCard project={project} large />
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="other-projects" className="flex flex-col gap-8 pt-8 pb-24">
        <SectionTitle id="other-projects">{t('projects.others')}</SectionTitle>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {others.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
