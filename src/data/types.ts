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

/** Content of a case-study page (project or professional experience). */
export interface CaseStudy {
  context: Localized
  whatIDid: Localized<string[]>
  /** Ordered stages drawn as a pipeline diagram. */
  architecture: { title: Localized; detail: Localized }[]
  results?: Metric[]
  /** Extra free-form sections (quality, roadmap, limits, lessons…). */
  sections?: { title: Localized; items: Localized<string[]> }[]
  links?: Link[]
  /** Media still to be provided: rendered as a labelled placeholder. */
  mediaPlaceholder?: Localized
}

export interface Project {
  slug: string
  title: string
  kind: Localized
  summary: Localized
  stack: string[]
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
  caseStudy?: CaseStudy
}

export interface Education {
  school: string
  degree: Localized
  period: Localized
}
