/**
 * Marked slot for a visual that still has to be provided (photo, GIF, diagram).
 * Replace it with an <img> or <video> once the file exists.
 */
export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex min-h-60 items-center justify-center rounded-lg border border-dashed border-line-strong bg-canvas p-6 text-center font-mono text-[13px] text-ink-muted ${className}`}
    >
      [{label}]
    </div>
  )
}
