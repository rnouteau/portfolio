import { m, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

/**
 * Fades its content in when it scrolls into view.
 * Disabled automatically for visitors who ask for reduced motion (MotionConfig in App).
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  // No fade at all for visitors who ask for less motion: content is simply there.
  if (useReducedMotion()) return <div className={className}>{children}</div>
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: 'easeOut', delay }}
    >
      {children}
    </m.div>
  )
}
