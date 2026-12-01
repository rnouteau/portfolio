import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { Experience } from '../data/types'
import { path } from '../lib/routes'
import { TONE } from '../lib/tone'
import { useLang } from '../lib/useLang'
import { Thumb } from './Thumb'
import { Arrow } from './ui/ButtonLink'
import { TagList } from './ui/Tag'

const tone = TONE.experience

/** Row for a professional experience, in sky blue. Clickable when it has a detail page. */
export function ExperienceCard({
  experience,
  compact = false,
}: {
  experience: Experience
  compact?: boolean
}) {
  const lang = useLang()
  const { t } = useTranslation()
  const detail = experience.caseStudy ? path(lang, 'experiences', experience.slug) : undefined

  return (
    <article
      className={`group relative grid overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 md:grid-cols-[200px_1fr] ${
        detail
          ? `hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(92,200,255,0.35)] ${tone.borderHover}`
          : ''
      }`}
    >
      <Thumb kind={experience.thumb} tone="experience" className="h-28 md:h-auto" />
      <div className={`flex flex-col gap-3 ${compact ? 'p-6' : 'p-6 md:p-8'}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-3xl leading-none font-bold uppercase">
            {detail ? (
              <Link
                to={detail}
                className={`transition-colors ${tone.textHover} after:absolute after:inset-0 after:rounded-2xl`}
              >
                {experience.company}
              </Link>
            ) : (
              experience.company
            )}
          </h3>
          <span className={`text-sm font-semibold ${tone.text}`}>{experience.period[lang]}</span>
        </div>
        <p className="text-sm font-medium text-ink">
          {experience.role[lang]} · <span className="text-ink-muted">{experience.place[lang]}</span>
        </p>
        {!compact && <p className="leading-relaxed text-ink-soft">{experience.summary[lang]}</p>}
        {!compact && experience.stack.length > 0 && (
          <TagList items={experience.stack} label={t('common.stack')} tone="experience" />
        )}
        {detail && (
          <span aria-hidden="true" className={`mt-1 text-sm font-semibold ${tone.text}`}>
            {t('common.readMore')} <Arrow />
          </span>
        )}
      </div>
    </article>
  )
}
