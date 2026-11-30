export const LANGS = ['fr', 'en'] as const
export type Lang = (typeof LANGS)[number]
export const DEFAULT_LANG: Lang = 'fr'

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && (LANGS as readonly string[]).includes(value)
}

/** Top-level sections of the site and their URL segment in each language. */
export const SECTIONS = {
  home: { fr: '', en: '' },
  projects: { fr: 'projets', en: 'projects' },
  experiences: { fr: 'experiences', en: 'experience' },
  about: { fr: 'a-propos', en: 'about' },
  contact: { fr: 'contact', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>

export type Section = keyof typeof SECTIONS

/** Builds a localized path, e.g. path('fr', 'projects', 'sportai') → '/fr/projets/sportai'. */
export function path(lang: Lang, section: Section, slug?: string): string {
  const segment = SECTIONS[section][lang]
  return '/' + [lang, segment, slug].filter(Boolean).join('/')
}

/** Finds which section a URL segment belongs to, whatever its language. */
export function sectionFromSegment(segment: string | undefined): Section | undefined {
  if (!segment) return 'home'
  return (Object.keys(SECTIONS) as Section[]).find((key) =>
    LANGS.some((lang) => SECTIONS[key][lang] === segment),
  )
}

/**
 * Returns the same page in another language:
 * '/fr/projets/sportai' → '/en/projects/sportai'. Unknown paths fall back to the home page.
 */
export function switchLang(pathname: string, to: Lang): string {
  const [, , segment, ...rest] = pathname.split('/')
  const section = sectionFromSegment(segment)
  if (!section) return path(to, 'home')
  return path(to, section, rest.filter(Boolean).join('/') || undefined)
}

/** Preferred language for a first visit: saved choice, then browser language, then French. */
export function preferredLang(): Lang {
  try {
    const saved = localStorage.getItem('lang') ?? undefined
    if (isLang(saved)) return saved
  } catch {
    // localStorage can be unavailable (private mode, sandbox): ignore.
  }
  const browser = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : undefined
  return isLang(browser) ? browser : DEFAULT_LANG
}

export function rememberLang(lang: Lang): void {
  try {
    localStorage.setItem('lang', lang)
  } catch {
    // ignore
  }
}
