import { useTranslation } from 'react-i18next'
import { KEY_STATS } from '../data/site'
import { useLang } from '../lib/useLang'

export function StatsBand() {
  const { t } = useTranslation()
  const lang = useLang()
  return (
    <section aria-label={t('home.statsTitle')}>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        {KEY_STATS.map((stat) => (
          <div key={stat.key} className="flex flex-col-reverse gap-1 bg-surface p-6 md:p-7">
            <dt className="text-sm text-ink-muted">{t(stat.key)}</dt>
            <dd className="font-display text-4xl leading-none font-bold whitespace-nowrap text-accent sm:text-5xl">
              {lang === 'fr' ? stat.value : stat.valueEn}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
