import { useLocation } from 'react-router'
import { SITE } from '../data/site'
import { switchLang } from '../lib/routes'
import { useLang } from '../lib/useLang'

/**
 * Page title and meta tags. React 19 hoists <title>, <meta> and <link> into <head>.
 */
export function Seo({ title, description }: { title: string; description: string }) {
  const lang = useLang()
  const { pathname } = useLocation()
  const fullTitle = title.includes(SITE.name) ? title : `${title} — ${SITE.name}`
  const other = lang === 'fr' ? 'en' : 'fr'

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={SITE.url + pathname} />
      <meta property="og:locale" content={lang === 'fr' ? 'fr_FR' : 'en_GB'} />
      <link rel="canonical" href={SITE.url + pathname} />
      <link rel="alternate" hrefLang={other} href={SITE.url + switchLang(pathname, other)} />
    </>
  )
}
