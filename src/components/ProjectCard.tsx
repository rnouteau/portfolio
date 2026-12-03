import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Project } from '../data/types'
import { path } from '../lib/routes'
import { TONE } from '../lib/tone'
import { useLang } from '../lib/useLang'
import { Thumb } from './Thumb'
import { Arrow } from './ui/ButtonLink'
import { TagList } from './ui/Tag'

const tone = TONE.project

/**
 * Card for a project. The whole card is clickable: to its detail page when it has one,
 * otherwise to its GitHub repository.
 */
export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const lang = useLang()
  const { t } = useTranslation()
  const detail = project.caseStudy ? path(lang, 'projects', project.slug) : undefined
  const cover = 'after:absolute after:inset-0 after:rounded-2xl'

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(198,244,50,0.35)] ${tone.borderHover}`}
    >
      <Thumb kind={project.thumb} tone="project" className={large ? 'h-48 md:h-56' : 'h-36'} />
      <div className={`flex flex-1 flex-col gap-3 ${large ? 'p-7 md:p-8' : 'p-6'}`}>
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={tone.text}>{project.kind[lang]}</span>
          {project.status === 'in-progress' && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 whitespace-nowrap text-on-accent">
              {t('common.inProgress')}
            </span>
          )}
        </div>
        <h3
          className={`font-display leading-none font-bold uppercase ${large ? 'text-4xl md:text-5xl' : 'text-3xl'}`}
        >
          {detail ? (
            // The link covers the whole card (::after) while keeping one focusable element.
            <Link to={detail} className={`transition-colors ${tone.textHover} ${cover}`}>
              {project.title}
            </Link>
          ) : project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className={`transition-colors ${tone.textHover} ${cover}`}
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="leading-relaxed text-ink-soft">{project.summary[lang]}</p>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <TagList items={project.stack} label={t('common.stack')} />
          <div className="flex items-center justify-between gap-4 text-sm font-semibold">
            {detail || project.repo ? (
              <span aria-hidden="true" className={tone.text}>
                {detail ? t('common.readMore') : 'GitHub'} <Arrow />
              </span>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-4">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className={`relative z-10 inline-flex min-h-11 items-center transition-colors ${tone.text} hover:text-ink`}
                >
                  {t('common.demo')} ↗<span className="sr-only"> : {project.title}</span>
                </a>
              )}
              {detail && project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 inline-flex min-h-11 items-center text-ink-muted transition-colors hover:text-ink"
                >
                  {t('common.code')} ↗<span className="sr-only"> : {project.title}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
