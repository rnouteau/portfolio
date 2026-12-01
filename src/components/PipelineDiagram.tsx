import type { CaseStudy } from '../data/types'
import { TONE, type Tone } from '../lib/tone'
import { useLang } from '../lib/useLang'

/**
 * Ordered stages of a pipeline: a horizontal row with arrows on large screens,
 * a vertical column on smaller ones.
 */
export function PipelineDiagram({ steps, tone }: { steps: CaseStudy['architecture']; tone: Tone }) {
  const lang = useLang()
  const c = TONE[tone]
  return (
    <ol className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0">
      {steps.map((step, index) => (
        <li
          key={step.title.fr}
          className="flex flex-col items-stretch lg:flex-1 lg:flex-row lg:items-center"
        >
          <div
            className={`flex flex-1 flex-col gap-1.5 self-stretch rounded-xl border border-line bg-surface p-4 transition-colors ${c.borderHover}`}
          >
            <span className={`text-xs font-bold ${c.text}`}>
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-lg leading-tight font-bold uppercase">
              {step.title[lang]}
            </span>
            <span className="text-sm leading-snug text-ink-soft">{step.detail[lang]}</span>
          </div>
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={`self-center py-1 text-lg font-bold lg:px-1.5 lg:py-0 ${c.text}`}
            >
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
