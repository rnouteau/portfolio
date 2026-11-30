import { useTranslation } from 'react-i18next'
import { SITE } from '../data/site'
import { asset } from '../lib/asset'
import { useLang } from '../lib/useLang'

/** E-mail, LinkedIn, GitHub and CV links, used in the footer and on the contact page. */
export function ContactLinks({ vertical = false }: { vertical?: boolean }) {
  const lang = useLang()
  const { t } = useTranslation()
  const item = 'inline-flex min-h-11 items-center font-mono text-[15px] text-ink hover:text-accent'

  return (
    <ul className={`flex gap-x-7 gap-y-1 ${vertical ? 'flex-col' : 'flex-wrap'}`}>
      <li>
        <a className={item} href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </li>
      <li>
        <a className={item} href={SITE.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </li>
      <li>
        <a className={item} href={SITE.github} target="_blank" rel="noreferrer">
          GitHub ↗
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
