import { m, useReducedMotion } from 'motion/react'

/**
 * Top view of a tennis court with "detections" drawn over it: two player boxes and the ball,
 * as a computer-vision model would output them. Purely decorative.
 */
export function CourtVisual() {
  const reduce = useReducedMotion()
  const loop = (duration: number) =>
    reduce
      ? undefined
      : { duration, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const }

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/5] w-full max-w-md rounded-lg bg-surface-2 p-4 sm:aspect-[5/6]"
    >
      <svg viewBox="0 0 400 480" className="size-full" fill="none">
        {/* Court lines */}
        <g stroke="#E8EAED" strokeOpacity="0.85">
          <rect x="40" y="30" width="320" height="420" strokeWidth="3" />
          <line x1="80" y1="30" x2="80" y2="450" strokeWidth="2" />
          <line x1="320" y1="30" x2="320" y2="450" strokeWidth="2" />
          <line x1="80" y1="135" x2="320" y2="135" strokeWidth="2" />
          <line x1="80" y1="345" x2="320" y2="345" strokeWidth="2" />
          <line x1="200" y1="135" x2="200" y2="345" strokeWidth="2" />
          <line x1="20" y1="240" x2="380" y2="240" strokeWidth="3" strokeDasharray="6 5" />
        </g>
        {/* Court keypoints (homography) */}
        <g fill="#C6F432">
          {[
            [40, 30],
            [360, 30],
            [40, 450],
            [360, 450],
            [80, 135],
            [320, 135],
            [80, 345],
            [320, 345],
            [200, 135],
            [200, 345],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
          ))}
        </g>
      </svg>

      {/* Player near the camera */}
      <m.div
        className="absolute h-[22%] w-[13%] border-2 border-accent"
        style={{ left: '56%', top: '68%' }}
        animate={reduce ? undefined : { left: ['52%', '62%'] }}
        transition={loop(3.2)}
      >
        <span className="absolute -top-6 left-[-2px] bg-accent px-1.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-on-accent">
          player_1 0.94
        </span>
      </m.div>

      {/* Player far from the camera */}
      <m.div
        className="absolute h-[15%] w-[9%] border-2 border-detect-2"
        style={{ left: '34%', top: '9%' }}
        animate={reduce ? undefined : { left: ['30%', '42%'] }}
        transition={loop(2.6)}
      >
        <span className="absolute -top-6 left-[-2px] bg-detect-2 px-1.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-on-accent">
          player_2 0.91
        </span>
      </m.div>

      {/* Ball */}
      <m.div
        className="absolute size-3.5 rounded-full bg-accent shadow-[0_0_0_6px_rgba(198,244,50,0.25)]"
        style={{ left: '45%', top: '42%' }}
        animate={reduce ? undefined : { left: ['40%', '58%'], top: ['28%', '62%'] }}
        transition={loop(1.8)}
      />
    </div>
  )
}
