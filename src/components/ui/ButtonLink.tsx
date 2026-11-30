import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-accent-strong',
  secondary: 'border border-line-strong text-ink hover:border-accent hover:text-accent',
  ghost: 'text-ink hover:text-accent',
}

interface Props {
  to: string
  variant?: Variant
  children: ReactNode
  download?: boolean
}

/** A link styled as a button. Internal paths use the router, others a plain <a>. */
export function ButtonLink({ to, variant = 'primary', children, download }: Props) {
  const className = `inline-flex min-h-11 items-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors ${styles[variant]}`
  const external = /^(https?:|mailto:)/.test(to) || download
  if (external) {
    const newTab = to.startsWith('http')
    return (
      <a
        href={to}
        className={className}
        download={download || undefined}
        {...(newTab ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
