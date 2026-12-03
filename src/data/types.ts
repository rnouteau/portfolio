import type { Lang } from '../lib/routes'

/** A value written in both languages. */
export type Localized<T = string> = Record<Lang, T>

export interface Metric {
  value: Localized
  label: Localized
}

export interface Link {
  label: Localized
  href: string
}

/** Drawn motif shown on a card until a real screenshot exists. */
export type Thumb =
  'court' | 'route' | 'plant' | 'chess' | 'rag' | 'chart' | 'sticks' | 'film' | 'skin' | 'sensor'

/** Content of a case-study page (project or professional experience). */
export interface CaseStudy {
  /** Three-point summary shown at the top: problem, what I did, result. */
  highlights: { problem: Localized; did: Localized; result: Localized }
  context: Localized
  whatIDid: Localized<string[]>
  /** Ordered stages drawn as a pipeline diagram. */
  architecture: { title: Localized; detail: Localized }[]
  results?: Metric[]
  /** Extra free-form sections (quality, roadmap, limits, lessons…). */
  sections?: { title: Localized; items: Localized<string[]> }[]
  links?: Link[]
  /** Visual shown next to the title of the detail page. */
  heroVisual?: 'court'
}

export interface Project {
  slug: string
  title: string
  kind: Localized
  summary: Localized
  stack: string[]
  thumb: Thumb
  /** Public GitHub repository, if any. */
  repo?: string
  /** Public live demo, if any. */
  demo?: string
  status?: 'in-progress'
  featured?: boolean
  /** Only projects with a case study get their own page. */
  caseStudy?: CaseStudy
}

export interface Experience {
  slug: string
  company: string
  role: Localized
  place: Localized
  period: Localized
  summary: Localized
  stack: string[]
  thumb: Thumb
  caseStudy?: CaseStudy
}

export interface Education {
  school: string
  degree: Localized
  period: Localized
}
