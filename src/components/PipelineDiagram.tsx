import type { CaseStudy } from '../data/types'
import { useLang } from '../lib/useLang'

/** Ordered, numbered stages of a pipeline: a grid on large screens, a column on phones. */
export function PipelineDiagram({ steps }: { steps: CaseStudy['architecture'] }) {
  const lang = useLang()
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
        <li
          key={step.title.fr}
          className="relative flex flex-col gap-2 rounded-lg border border-line bg-surface p-5"
        >
          <span className="font-mono text-xs text-accent">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-xl leading-tight font-bold uppercase">
            {step.title[lang]}
          </span>
          <span className="text-sm leading-relaxed text-ink-soft">{step.detail[lang]}</span>
          {/* On phones the steps stack: an arrow links each one to the next. */}
          {index < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -bottom-3.5 left-6 font-mono text-accent sm:hidden"
            >
              ↓
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
