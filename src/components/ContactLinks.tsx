import { useTranslation } from 'react-i18next'
import { SITE } from '../data/site'
import { asset } from '../lib/asset'
import { useLang } from '../lib/useLang'

/** E-mail, LinkedIn, GitHub and CV links, used in the footer and on the contact page. */
export function ContactLinks({ vertical = false }: { vertical?: boolean }) {
  const lang = useLang()
  const { t } = useTranslation()
  const item =
    'group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-ink-soft transition-colors hover:text-ink'
  const arrow = (
    <span
      aria-hidden="true"
      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      ↗
    </span>
  )

  return (
    <ul className={`flex gap-x-8 gap-y-1 ${vertical ? 'flex-col' : 'flex-wrap'}`}>
      <li>
        <a className={item} href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </li>
      <li>
        <a className={item} href={SITE.linkedin} target="_blank" rel="noreferrer">
          LinkedIn {arrow}
        </a>
      </li>
      <li>
        <a className={item} href={SITE.github} target="_blank" rel="noreferrer">
          GitHub {arrow}
        </a>
      </li>
      <li>
        <a className={item} href={asset(SITE.cv[lang])} download>
          {t('common.downloadCv')} (PDF)
        </a>
      </li>
    </ul>
  )
}
