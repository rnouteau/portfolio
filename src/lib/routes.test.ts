import { describe, expect, it } from 'vitest'
import { isLang, path, preferredLang, sectionFromSegment, switchLang } from './routes'

describe('path', () => {
  it('builds localized paths', () => {
    expect(path('fr', 'home')).toBe('/fr')
    expect(path('fr', 'projects')).toBe('/fr/projets')
    expect(path('en', 'projects', 'sportai')).toBe('/en/projects/sportai')
    expect(path('en', 'about')).toBe('/en/about')
  })
})

describe('switchLang', () => {
  it.each([
    ['/fr', 'en', '/en'],
    ['/fr/projets', 'en', '/en/projects'],
    ['/fr/projets/sportai', 'en', '/en/projects/sportai'],
    ['/en/experience/spash-tennis', 'fr', '/fr/experiences/spash-tennis'],
    ['/en/about', 'fr', '/fr/a-propos'],
    ['/fr/page-inconnue', 'en', '/en'],
  ] as const)('%s → %s gives %s', (from, to, expected) => {
    expect(switchLang(from, to)).toBe(expected)
  })
})

describe('helpers', () => {
  it('recognises languages', () => {
    expect(isLang('fr')).toBe(true)
    expect(isLang('de')).toBe(false)
    expect(isLang(undefined)).toBe(false)
  })

  it('maps a segment in any language to its section', () => {
    expect(sectionFromSegment('projets')).toBe('projects')
    expect(sectionFromSegment('projects')).toBe('projects')
    expect(sectionFromSegment(undefined)).toBe('home')
    expect(sectionFromSegment('nope')).toBeUndefined()
  })

  it('prefers the saved language', () => {
    localStorage.setItem('lang', 'en')
    expect(preferredLang()).toBe('en')
  })
})
