import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

/** Number that counts up from 0 when it scrolls into view. Shows the final value right away under reduced motion. */
export function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  locale,
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  locale: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, { duration: 1.2, ease: 'easeOut', onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduce, to])

  const shown = (reduce ? to : value).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  return (
    <span ref={ref}>
      {prefix}
      {shown}
      {suffix}
    </span>
  )
}
