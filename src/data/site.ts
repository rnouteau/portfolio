import type { Lang } from '../lib/routes'

export const SITE = {
  name: 'Robin Nouteau',
  url: 'https://robinnouteau.netlify.app',
  email: 'robinnouteau@gmail.com',
  linkedin: 'https://www.linkedin.com/in/robin-nouteau-8517a5241',
  github: 'https://github.com/rnouteau',
  photo: { webp: '/photo-robin.webp', jpg: '/photo-robin.jpg' },
  // Only a French CV exists for now: the English file is a copy until an English CV is provided.
  cv: {
    fr: '/cv/robin-nouteau-cv-fr.pdf',
    en: '/cv/robin-nouteau-cv-en.pdf',
  } satisfies Record<Lang, string>,
}

/** Headline results shown on the home page, from several projects. */
export const KEY_STATS = [
  { to: 94, decimals: 0, prefix: '', suffix: ' %', key: 'stats.players' },
  { to: 0.83, decimals: 2, prefix: '', suffix: '', key: 'stats.events' },
  { to: 480, decimals: 0, prefix: '', suffix: '', key: 'stats.species' },
  { to: 15, decimals: 0, prefix: '< ', suffix: ' min', key: 'stats.speed' },
] as const
