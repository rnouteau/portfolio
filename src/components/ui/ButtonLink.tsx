import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary' | 'sky'

const styles: Record<Variant, string> = {
  primary:
    'bg-accent text-on-accent hover:bg-accent-strong hover:shadow-[0_8px_30px_-8px_rgba(198,244,50,0.6)]',
  sky: 'bg-sky text-on-accent hover:bg-sky-strong hover:shadow-[0_8px_30px_-8px_rgba(92,200,255,0.6)]',
  secondary:
    'border border-line-strong bg-surface/60 text-ink hover:border-ink-muted hover:bg-surface',
}

interface Props {
  to: string
  variant?: Variant
  children: ReactNode
  download?: boolean
}

/** A link styled as a button. Internal paths use the router, others a plain <a>. */
export function ButtonLink({ to, variant = 'primary', children, download }: Props) {
  const className = `inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 ${styles[variant]}`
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

/** Small arrow that slides right when its parent `.group` is hovered. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block transition-transform duration-200 group-hover:translate-x-1 ${className}`}
    >
      →
    </span>
  )
}
