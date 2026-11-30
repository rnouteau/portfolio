import { useParams } from 'react-router'
import { DEFAULT_LANG, isLang, type Lang } from './routes'

/** Current language, read from the URL (/fr/… or /en/…). */
export function useLang(): Lang {
  const { lang } = useParams()
  return isLang(lang) ? lang : DEFAULT_LANG
}
