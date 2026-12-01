import { useTranslation } from 'react-i18next'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Seo } from '../components/Seo'
import { PageHeader, SectionTitle } from '../components/ui/Headings'
import { Section } from '../components/ui/Section'
import { PROJECTS } from '../data/projects'

export default function Projects() {
  const { t } = useTranslation()
  const withPage = PROJECTS.filter((project) => project.caseStudy)
  const others = PROJECTS.filter((project) => !project.caseStudy)

  return (
    <>
      <Seo title={t('projects.title')} description={t('projects.seoDescription')} />
      <PageHeader title={t('projects.title')} intro={t('projects.intro')} tone="project" />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {withPage.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} large />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section labelledBy="other-projects" alt>
        <div className="flex flex-col gap-8">
          <SectionTitle id="other-projects">{t('projects.others')}</SectionTitle>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  )
}
