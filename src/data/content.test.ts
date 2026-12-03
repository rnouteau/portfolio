import { describe, expect, it } from 'vitest'
import en from '../i18n/en.json'
import fr from '../i18n/fr.json'
import { EXPERIENCES } from './experiences'
import { PROJECTS } from './projects'

/** All "a.b.c" keys of a nested translation object. */
function keys(object: object, prefix = ''): string[] {
  return Object.entries(object).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? keys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )
}

describe('translations', () => {
  it('French and English have exactly the same keys', () => {
    expect(keys(en).sort()).toEqual(keys(fr).sort())
  })

  it('no translation is empty', () => {
    const empty = (o: object) =>
      keys(o).filter(
        (k) => !k.split('.').reduce<unknown>((v, p) => (v as Record<string, unknown>)[p], o),
      )
    expect(empty(fr)).toEqual([])
    expect(empty(en)).toEqual([])
  })
})

describe('content', () => {
  it('slugs are unique and URL-safe', () => {
    const slugs = [...PROJECTS, ...EXPERIENCES].map((item) => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/)
  })

  it('no placeholder text in brackets is published', () => {
    const text = JSON.stringify([PROJECTS, EXPERIENCES, fr, en])
    expect(text).not.toMatch(/\[(à|to) (compléter|préciser|add|specify)/i)
  })

  it('every case study has the same number of bullets in both languages', () => {
    for (const item of [...PROJECTS, ...EXPERIENCES]) {
      const study = item.caseStudy
      if (!study) continue
      expect(study.whatIDid.fr.length, item.slug).toBe(study.whatIDid.en.length)
      for (const section of study.sections ?? []) {
        expect(section.items.fr.length, item.slug).toBe(section.items.en.length)
      }
    }
  })

  it('every live demo is an https link', () => {
    for (const project of PROJECTS) {
      if (project.demo) expect(project.demo, project.slug).toMatch(/^https:\/\//)
    }
    expect(PROJECTS.find((p) => p.slug === 'sportai')?.demo).toBeDefined()
  })

  it('SPASH, Aléane, SportAI, TripPilot and RecoPlant have a detail page', () => {
    const detailed = [...PROJECTS, ...EXPERIENCES].filter((i) => i.caseStudy).map((i) => i.slug)
    expect(detailed.sort()).toEqual(['aleane', 'recoplant', 'spash-tennis', 'sportai', 'trippilot'])
  })
})
