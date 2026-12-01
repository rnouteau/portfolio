import type { ReactNode } from 'react'
import { TONE, type Tone } from '../../lib/tone'
import { Container } from './Section'

/** Small coloured label above a title. */
export function Kicker({ children, tone }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      className={`text-sm font-semibold tracking-wide ${tone ? TONE[tone].text : 'text-gradient'}`}
    >
      {children}
    </p>
  )
}

/** Section title in the condensed display font. */
export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-display text-4xl leading-none font-bold text-ink uppercase md:text-5xl"
    >
      {children}
    </h2>
  )
}

const HALO: Record<Tone | 'mixed', string> = {
  project: 'from-accent/20',
  experience: 'from-sky/20',
  mixed: 'from-accent/15 via-sky/10',
}

/** Top of an inner page: a band with a coloured glow, big title and intro. */
export function PageHeader({
  kicker,
  title,
  intro,
  tone,
}: {
  kicker?: ReactNode
  title: string
  intro?: string
  tone?: Tone
}) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-radial ${HALO[tone ?? 'mixed']} to-transparent blur-2xl`}
      />
      <Container className="relative flex flex-col gap-4 pt-16 pb-12 md:pt-20 md:pb-14">
        {kicker && <Kicker tone={tone}>{kicker}</Kicker>}
        <h1 className="font-display text-6xl leading-[0.9] font-bold uppercase md:text-8xl">
          {title}
        </h1>
        {intro && <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
      </Container>
    </header>
  )
}
