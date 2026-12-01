import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { path, type Section } from '../lib/routes'
import { useLang } from '../lib/useLang'
import { Reveal } from './Reveal'

type Example = {
  label: string
  section: Extract<Section, 'projects' | 'experiences'>
  slug?: string
}

const DOMAINS = [
  {
    key: 'vision',
    icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    examples: [
      { label: 'SportAI', section: 'projects', slug: 'sportai' },
      { label: 'RecoPlant', section: 'projects', slug: 'recoplant' },
      { label: 'SPASH', section: 'experiences', slug: 'spash-tennis' },
      { label: 'Aléane', section: 'experiences', slug: 'aleane' },
    ],
  },
  {
    key: 'data',
    icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    examples: [
      { label: 'Churn Prediction', section: 'projects' },
      { label: 'ChessAgent', section: 'projects' },
      { label: 'StickGame', section: 'projects' },
    ],
  },
  {
    key: 'llm',
    icon: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8 11h.01M12 11h.01M16 11h.01',
    examples: [
      { label: 'TripPilot', section: 'projects', slug: 'trippilot' },
      { label: 'OpenFood RAG', section: 'projects' },
    ],
  },
] as const satisfies readonly {
  key: 'vision' | 'data' | 'llm'
  icon: string
  examples: readonly Example[]
}[]

/** Three short blocks that show the breadth of the profile, each with example projects. */
export function Domains() {
  const lang = useLang()
  const { t } = useTranslation()
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {DOMAINS.map((domain, index) => (
        <Reveal key={domain.key} delay={index * 0.08}>
          <div className="group flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
            <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-accent/25 to-sky/25 text-ink transition-transform duration-300 group-hover:scale-110">
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={domain.icon} />
              </svg>
            </span>
            <h3 className="font-display text-3xl leading-none font-bold uppercase">
              {t(`domains.${domain.key}Title`)}
            </h3>
            <p className="leading-relaxed text-ink-soft">{t(`domains.${domain.key}`)}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-2" aria-label={t('domains.examples')}>
              {domain.examples.map((example: Example) => (
                <li key={example.label}>
                  <Link
                    to={path(lang, example.section, 'slug' in example ? example.slug : undefined)}
                    className={`inline-flex min-h-8 items-center rounded-full px-3 text-xs font-semibold transition-colors ${
                      example.section === 'projects'
                        ? 'bg-accent/15 text-accent hover:bg-accent hover:text-on-accent'
                        : 'bg-sky/15 text-sky hover:bg-sky hover:text-on-accent'
                    }`}
                  >
                    {example.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
