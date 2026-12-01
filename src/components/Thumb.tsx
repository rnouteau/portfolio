import type { Thumb as ThumbKind } from '../data/types'
import { TONE, type Tone } from '../lib/tone'

/**
 * Drawn motif for a project or experience card, tinted with its category colour.
 * Replace with a real screenshot later (an <img> in the same box).
 */
export function Thumb({
  kind,
  tone,
  className = '',
}: {
  kind: ThumbKind
  tone: Tone
  className?: string
}) {
  const c = TONE[tone].hex
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden ${TONE[tone].tint} ${className}`}
      style={{ backgroundImage: `radial-gradient(circle at 75% 20%, ${c}33, transparent 60%)` }}
    >
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-105"
        fill="none"
        stroke={c}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Motif kind={kind} c={c} />
      </svg>
    </div>
  )
}

function Motif({ kind, c }: { kind: ThumbKind; c: string }) {
  switch (kind) {
    case 'court':
      return (
        <g strokeWidth="2" opacity="0.9">
          <path d="M95 150 L120 30 H200 L225 150 Z" stroke="#eceef1" strokeOpacity="0.6" />
          <path
            d="M110 150 L130 30 M210 150 L190 30 M101 120 H219 M114 60 H206 M160 60 V120"
            stroke="#eceef1"
            strokeOpacity="0.45"
          />
          <path d="M88 92 H232" stroke="#eceef1" strokeOpacity="0.7" strokeDasharray="5 4" />
          <rect x="170" y="112" width="20" height="34" strokeWidth="2.5" />
          <rect x="137" y="36" width="14" height="22" strokeWidth="2.5" stroke="#5cc8ff" />
          <circle cx="150" cy="80" r="5" fill={c} stroke="none" />
          <path d="M150 80 Q 175 60 196 70" strokeDasharray="3 5" />
        </g>
      )
    case 'route':
      return (
        <g strokeWidth="2.5">
          <path d="M40 140 C 90 140, 90 70, 140 80 S 210 140, 270 50" strokeDasharray="6 6" />
          <circle cx="40" cy="140" r="7" fill={c} stroke="none" />
          <path
            d="M270 34 c -12 0 -18 9 -18 17 c 0 12 18 27 18 27 s 18 -15 18 -27 c 0 -8 -6 -17 -18 -17 z"
            fill={c}
            fillOpacity="0.2"
          />
          <circle cx="270" cy="51" r="5" fill={c} stroke="none" />
          <circle cx="140" cy="80" r="4" fill={c} stroke="none" />
          <path d="M60 40 h40 M60 52 h28" stroke="#eceef1" strokeOpacity="0.4" />
        </g>
      )
    case 'plant':
      return (
        <g strokeWidth="2.5">
          <path d="M160 160 V70" />
          <path
            d="M160 110 C 120 110, 100 80, 105 55 C 135 55, 160 80, 160 110 Z"
            fill={c}
            fillOpacity="0.2"
          />
          <path
            d="M160 90 C 200 90, 220 60, 215 35 C 185 35, 160 60, 160 90 Z"
            fill={c}
            fillOpacity="0.2"
          />
          <rect
            x="85"
            y="25"
            width="150"
            height="140"
            rx="8"
            stroke="#eceef1"
            strokeOpacity="0.35"
            strokeDasharray="8 6"
          />
          <path d="M228 150 h40 v-18" stroke="#eceef1" strokeOpacity="0.5" />
          <text
            x="268"
            y="128"
            fill={c}
            stroke="none"
            fontSize="14"
            fontFamily="JetBrains Mono"
            textAnchor="end"
          >
            0.97
          </text>
        </g>
      )
    case 'chess':
      return (
        <g>
          {Array.from({ length: 16 }, (_, i) => {
            const x = 100 + (i % 4) * 30
            const y = 30 + Math.floor(i / 4) * 30
            const dark = (i + Math.floor(i / 4)) % 2 === 0
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="30"
                height="30"
                fill={dark ? c : 'transparent'}
                fillOpacity="0.18"
                stroke="#eceef1"
                strokeOpacity="0.2"
              />
            )
          })}
          <path
            d="M175 128 h20 l-3 -8 h-14 z M180 120 l-2 -20 h14 l-2 20 M185 100 v-12 M179 92 h12"
            strokeWidth="2.5"
          />
          <path d="M130 75 L 185 55" strokeDasharray="4 5" strokeWidth="2" />
        </g>
      )
    case 'rag':
      return (
        <g strokeWidth="2">
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={60 + i * 12}
              y={40 + i * 12}
              width="70"
              height="90"
              rx="6"
              fill="#1b2026"
              stroke="#eceef1"
              strokeOpacity={0.3 + i * 0.2}
            />
          ))}
          <path d="M100 100 h30 M100 112 h22 M100 88 h34" stroke="#eceef1" strokeOpacity="0.5" />
          <path d="M160 95 h40" strokeDasharray="4 4" />
          <rect
            x="205"
            y="60"
            width="70"
            height="44"
            rx="12"
            fill={c}
            fillOpacity="0.2"
            strokeWidth="2.5"
          />
          <path d="M222 120 l8 -16" strokeWidth="2.5" />
          <circle cx="225" cy="82" r="3" fill={c} stroke="none" />
          <circle cx="240" cy="82" r="3" fill={c} stroke="none" />
          <circle cx="255" cy="82" r="3" fill={c} stroke="none" />
        </g>
      )
    case 'chart':
      return (
        <g strokeWidth="2.5">
          <path d="M50 150 H270 M50 150 V30" stroke="#eceef1" strokeOpacity="0.4" />
          {[50, 80, 65, 110, 95].map((h, i) => (
            <rect
              key={i}
              x={70 + i * 40}
              y={150 - h}
              width="22"
              height={h}
              rx="3"
              fill={c}
              fillOpacity={i === 3 ? 0.6 : 0.2}
            />
          ))}
          <path d="M80 100 L120 75 L160 88 L200 45 L240 58" stroke="#5cc8ff" />
        </g>
      )
    case 'sticks':
      return (
        <g strokeWidth="5">
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M${86 + i * 18} 50 V130`}
              stroke={i > 5 ? '#eceef1' : c}
              strokeOpacity={i > 5 ? 0.25 : 0.9}
            />
          ))}
          <path d="M70 150 H250" strokeWidth="2" stroke="#eceef1" strokeOpacity="0.3" />
        </g>
      )
    case 'film':
      return (
        <g strokeWidth="2">
          <rect x="50" y="50" width="220" height="80" rx="6" stroke="#eceef1" strokeOpacity="0.4" />
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={58 + i * 21.5}
              y="56"
              width="10"
              height="6"
              fill="#eceef1"
              fillOpacity="0.3"
              stroke="none"
            />
          ))}
          <rect
            x="110"
            y="72"
            width="60"
            height="40"
            fill={c}
            fillOpacity="0.25"
            strokeWidth="2.5"
          />
          <path d="M110 60 V125 M170 60 V125" strokeWidth="2.5" />
        </g>
      )
    case 'skin':
      return (
        <g strokeWidth="2.5">
          <ellipse cx="160" cy="92" rx="45" ry="58" stroke="#eceef1" strokeOpacity="0.45" />
          <rect x="128" y="60" width="26" height="22" />
          <rect x="172" y="104" width="22" height="18" />
          <circle cx="140" cy="71" r="3" fill={c} stroke="none" />
          <circle cx="183" cy="113" r="3" fill={c} stroke="none" />
          <path d="M215 60 h45 M215 76 h32 M215 92 h40" stroke="#eceef1" strokeOpacity="0.4" />
        </g>
      )
    case 'sensor':
      return (
        <g strokeWidth="2.5">
          <rect
            x="90"
            y="40"
            width="80"
            height="110"
            rx="12"
            stroke="#eceef1"
            strokeOpacity="0.5"
          />
          <path d="M100 110 L115 90 L130 100 L145 70 L160 85" />
          <circle cx="230" cy="80" r="10" fill={c} fillOpacity="0.3" />
          <path d="M210 60 a28 28 0 0 1 40 0 M200 50 a42 42 0 0 1 60 0" />
        </g>
      )
  }
}
