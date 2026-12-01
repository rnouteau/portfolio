import { useTranslation } from 'react-i18next'
import { KEY_STATS } from '../data/site'
import { useLang } from '../lib/useLang'
import { CountUp } from './CountUp'

const COLORS = ['text-sky', 'text-accent', 'text-accent', 'text-sky'] as const

export function StatsBand() {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {KEY_STATS.map((stat, index) => (
        <div
          key={stat.key}
          className="flex flex-col-reverse gap-2 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong"
        >
          <dt className="text-sm leading-snug text-ink-muted">{t(stat.key)}</dt>
          <dd
            className={`font-display text-4xl leading-none font-bold whitespace-nowrap sm:text-5xl ${COLORS[index]}`}
          >
            <CountUp
              to={stat.to}
              decimals={stat.decimals}
              prefix={stat.prefix}
              suffix={lang === 'en' ? stat.suffix.replace(' %', '%') : stat.suffix}
              locale={lang === 'fr' ? 'fr-FR' : 'en-GB'}
            />
          </dd>
        </div>
      ))}
    </dl>
  )
}
