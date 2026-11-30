import type { Lang } from '../lib/routes'

/**
 * Personal links. TODO(Robin): replace the placeholders with your real addresses.
 */
export const SITE = {
  name: 'Robin Nouteau',
  url: 'https://robin-nouteau.netlify.app',
  email: 'ton.email@exemple.com',
  linkedin: 'https://www.linkedin.com/in/TON-PROFIL',
  github: 'https://github.com/TON-COMPTE',
  cv: {
    fr: '/cv/robin-nouteau-cv-fr.pdf',
    en: '/cv/robin-nouteau-cv-en.pdf',
  } satisfies Record<Lang, string>,
}

/** Headline figures shown on the home page (from the SPASH internship). */
export const KEY_STATS = [
  { value: '93,8 %', valueEn: '93.8%', key: 'stats.players' },
  { value: '88,4 %', valueEn: '88.4%', key: 'stats.ball' },
  { value: '< 15 min', valueEn: '< 15 min', key: 'stats.speed' },
  { value: '19', valueEn: '19', key: 'stats.modules' },
] as const
