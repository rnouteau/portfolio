/**
 * Colour of a category: lime for projects, sky blue for experience.
 * Tailwind needs full class names written out, so each tone lists its own.
 */
export type Tone = 'project' | 'experience'

export const TONE = {
  project: {
    text: 'text-accent',
    textHover: 'group-hover:text-accent',
    bg: 'bg-accent',
    border: 'border-accent',
    borderHover: 'hover:border-accent/70',
    tint: 'bg-accent/[0.06]',
    tintStrong: 'bg-accent/15',
    ring: 'ring-accent/40',
    hex: '#c6f432',
  },
  experience: {
    text: 'text-sky',
    textHover: 'group-hover:text-sky',
    bg: 'bg-sky',
    border: 'border-sky',
    borderHover: 'hover:border-sky/70',
    tint: 'bg-sky/[0.06]',
    tintStrong: 'bg-sky/15',
    ring: 'ring-sky/40',
    hex: '#5cc8ff',
  },
} as const satisfies Record<Tone, Record<string, string>>
