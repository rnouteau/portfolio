import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { CaseStudyView } from '../components/CaseStudyView'
import { Seo } from '../components/Seo'
import { findExperience } from '../data/experiences'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'
import NotFound from './NotFound'

export default function ExperienceDetail() {
  const { slug } = useParams()
  const lang = useLang()
  const { t } = useTranslation()
  const experience = findExperience(slug)

  if (!experience?.caseStudy) return <NotFound />

  return (
    <>
      <Seo title={experience.company} description={experience.summary[lang]} />
      <CaseStudyView
        kicker={`${experience.role[lang]} · ${experience.period[lang]} · ${experience.place[lang]}`}
        title={experience.company}
        summary={experience.summary[lang]}
        stack={experience.stack}
        study={experience.caseStudy}
        backTo={path(lang, 'experiences')}
        tone="experience"
        backLabel={t('nav.experiences')}
      />
    </>
  )
}
