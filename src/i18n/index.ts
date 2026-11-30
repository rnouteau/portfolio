import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { DEFAULT_LANG, isLang } from '../lib/routes'
import en from './en.json'
import fr from './fr.json'

export const resources = {
  fr: { translation: fr },
  en: { translation: en },
} as const

// The language comes from the URL. Read it once at start-up so the first render is already
// in the right language; LangLayout then calls i18n.changeLanguage when it changes.
function langFromUrl() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const route = window.location.hash.startsWith('#/')
    ? window.location.hash.slice(1)
    : window.location.pathname
  const segment = route.replace(import.meta.env.BASE_URL, '/').split('/')[1]
  return isLang(segment) ? segment : DEFAULT_LANG
}

void i18n.use(initReactI18next).init({
  resources,
  lng: langFromUrl(),
  fallbackLng: DEFAULT_LANG,
  interpolation: { escapeValue: false },
})

export default i18n
