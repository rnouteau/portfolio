import 'i18next'
import type fr from './fr.json'

// Type-checked translation keys: t('nav.home') autocompletes, t('nav.typo') fails to compile.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: { translation: typeof fr }
  }
}
