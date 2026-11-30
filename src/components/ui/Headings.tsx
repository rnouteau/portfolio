import type { ReactNode } from 'react'

/** Small mono label used above sections, e.g. "01 — projets". */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[13px] text-accent">{children}</p>
}

/** Section title in the condensed display font. */
export function SectionTitle({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="font-display text-4xl leading-none font-bold tracking-wide text-ink uppercase md:text-5xl"
    >
      {children}
    </h2>
  )
}

/** Top of an inner page: eyebrow, big title, intro. */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow?: ReactNode
  title: string
  intro?: string
}) {
  return (
    <header className="flex flex-col gap-5 border-b border-line pt-16 pb-12 md:pt-24 md:pb-16">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="font-display text-6xl leading-[0.9] font-bold uppercase md:text-8xl">
        {title}
      </h1>
      {intro && <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
    </header>
  )
}
