import { TONE, type Tone } from '../../lib/tone'

export function Tag({ children, tone }: { children: string; tone?: Tone }) {
  return (
    <li
      className={`rounded-full px-3 py-1 font-mono text-xs ${
        tone ? `${TONE[tone].tintStrong} ${TONE[tone].text}` : 'bg-surface-2 text-ink-soft'
      }`}
    >
      {children}
    </li>
  )
}

export function TagList({ items, label, tone }: { items: string[]; label?: string; tone?: Tone }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <Tag key={item} tone={tone}>
          {item}
        </Tag>
      ))}
    </ul>
  )
}
