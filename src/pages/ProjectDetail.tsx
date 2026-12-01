import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { CaseStudyView } from '../components/CaseStudyView'
import { Seo } from '../components/Seo'
import { findProject } from '../data/projects'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const lang = useLang()
  const { t } = useTranslation()
  const project = findProject(slug)

  if (!project?.caseStudy) return <NotFound />

  return (
    <>
      <Seo title={project.title} description={project.summary[lang]} />
      <CaseStudyView
        kicker={project.kind[lang]}
        title={project.title}
        summary={project.summary[lang]}
        stack={project.stack}
        study={project.caseStudy}
        backTo={path(lang, 'projects')}
        tone="project"
        backLabel={t('nav.projects')}
      />
    </>
  )
}
