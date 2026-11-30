import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Project } from '../data/types'
import { path } from '../lib/routes'
import { useLang } from '../lib/useLang'
import { TagList } from './ui/Tag'

/** Card for a project. Projects with a case study link to their detail page. */
export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const lang = useLang()
  const { t } = useTranslation()
  const href = project.caseStudy ? path(lang, 'projects', project.slug) : undefined

  return (
    <article
      className={`group relative flex h-full flex-col gap-4 rounded-xl border border-line bg-surface p-7 transition-colors ${
        href ? 'hover:border-line-strong' : ''
      } ${large ? 'md:p-9' : ''}`}
    >
      <div className="flex items-center gap-3 font-mono text-xs">
        <span className="text-ink-muted">{project.kind[lang]}</span>
        {project.status === 'in-progress' && (
          <span className="shrink-0 rounded bg-accent px-2 py-0.5 font-semibold whitespace-nowrap text-on-accent">
            {t('common.inProgress')}
          </span>
        )}
      </div>
      <h3
        className={`font-display leading-none font-bold uppercase ${large ? 'text-5xl md:text-6xl' : 'text-3xl'}`}
      >
        {href ? (
          // The link covers the whole card (::after) while keeping one focusable element.
          <Link
            to={href}
            className="group-hover:text-accent after:absolute after:inset-0 after:rounded-xl"
          >
            {project.title}
          </Link>
        ) : (
          project.title
        )}
      </h3>
      <p className="leading-relaxed text-ink-soft">{project.summary[lang]}</p>
      <div className="mt-auto flex flex-col gap-5 pt-2">
        <TagList items={project.stack} label={t('common.stack')} />
        {href && (
          <span aria-hidden="true" className="font-mono text-[13px] text-accent">
            {t('common.readMore')} →
          </span>
        )}
      </div>
    </article>
  )
}
