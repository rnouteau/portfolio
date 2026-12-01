import type { ReactNode } from 'react'

/** Centred page width. */
export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>
}

/**
 * Full-width band. `alt` gives it a slightly lighter background so sections alternate.
 */
export function Section({
  children,
  alt = false,
  className = '',
  labelledBy,
}: {
  children: ReactNode
  alt?: boolean
  className?: string
  labelledBy?: string
}) {
  return (
    <section
      aria-labelledby={labelledBy}
      className={`py-16 md:py-20 ${alt ? 'border-y border-line bg-band' : ''} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  )
}
