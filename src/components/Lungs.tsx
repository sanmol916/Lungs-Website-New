import { useEffect, useRef, useState } from 'react'
import { getLungVisual, type LungVisual } from '../lib/health'

interface LungsProps {
  /** target health score 0-100 */
  score: number
  /** unique id so multiple instances don't share <defs> */
  uid?: string
  className?: string
  breathing?: boolean
}

/**
 * Anatomically-inspired, fully controllable lungs illustration.
 * Tissue color, airway tone, necrotic damage, smoke haze, saturation and
 * brightness all morph smoothly as the health score changes.
 */
export default function Lungs({
  score,
  uid = 'lung',
  className = '',
  breathing = true,
}: LungsProps) {
  const [display, setDisplay] = useState(score)
  const raf = useRef<number>()
  const from = useRef(score)
  const start = useRef(0)

  // ease the displayed score toward the target so colors morph fluidly
  useEffect(() => {
    from.current = display
    start.current = performance.now()
    const dur = 900
    const target = score
    const startVal = from.current
    const tick = (now: number) => {
      const t = Math.min(1, (now - start.current) / dur)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(startVal + (target - startVal) * eased)
      if (t < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score])

  const v: LungVisual = getLungVisual(display)

  const id = (s: string) => `${uid}-${s}`

  // Right-side (viewer-right) lobe + airway, mirrored for the left.
  const lobePath =
    'M212 168 C225 150 252 144 276 156 C306 170 326 208 333 258 ' +
    'C339 304 334 350 311 386 C294 412 260 418 240 404 ' +
    'C225 393 219 362 217 320 C215 280 209 232 207 202 ' +
    'C206 184 207 174 212 168 Z'

  const bronchi = [
    'M210 176 C218 200 232 216 248 236',
    'M248 236 C262 252 270 276 274 300',
    'M248 236 C236 256 230 282 230 308',
    'M274 300 C282 312 296 318 308 320',
    'M230 308 C224 330 226 356 236 378',
    'M210 176 C204 206 202 246 203 286',
  ]

  return (
    <div
      className={className}
      style={{
        filter: `saturate(${v.saturation}) brightness(${v.brightness})`,
        transition: 'filter 0.5s ease',
      }}
    >
      <svg
        viewBox="0 0 400 470"
        width="100%"
        height="100%"
        role="img"
        aria-label="Lung health visualization"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* tissue body gradient */}
          <radialGradient id={id('tissue')} cx="42%" cy="30%" r="85%">
            <stop offset="0%" stopColor={v.tissueLight} />
            <stop offset="55%" stopColor={v.tissueLight} />
            <stop offset="100%" stopColor={v.tissueDark} />
          </radialGradient>

          {/* airway gradient */}
          <linearGradient id={id('air')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={v.bronchi} />
            <stop offset="100%" stopColor={v.tissueDark} />
          </linearGradient>

          {/* soft glow */}
          <filter id={id('glow')} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="9" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* organic edge softening */}
          <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>

          {/* necrotic / damage noise */}
          <filter id={id('damage')}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045 0.06"
              numOctaves={3}
              seed={7}
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.08  0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 1.3 -0.45"
            />
          </filter>

          {/* smoke haze */}
          <filter id={id('smoke')}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.02"
              numOctaves={4}
              seed={11}
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.55  0 0 0 0 0.55  0 0 0 0 0.6  0 0 0 0.9 -0.18"
            />
          </filter>

          {/* clip to lung body for overlays */}
          <clipPath id={id('clipR')}>
            <path d={lobePath} />
          </clipPath>
          <clipPath id={id('clipL')}>
            <path d={lobePath} transform="translate(400,0) scale(-1,1)" />
          </clipPath>

          {/* surface sheen */}
          <radialGradient id={id('sheen')} cx="40%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ambient halo behind organ */}
        <ellipse
          cx="200"
          cy="250"
          rx="150"
          ry="180"
          fill={v.glow}
          opacity={0.1 + v.vitality * 0.14}
          style={{ transition: 'fill 0.5s' }}
          filter={`url(#${id('glow')})`}
        />

        <g
          className={breathing ? 'animate-breathe' : ''}
          style={{ transformOrigin: '200px 250px' }}
        >
          {/* ---------- Trachea ---------- */}
          <g>
            <rect
              x="190"
              y="38"
              width="20"
              height="118"
              rx="10"
              fill={`url(#${id('air')})`}
            />
            {/* cartilage rings */}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={i}
                x1="192"
                x2="208"
                y1={50 + i * 12}
                y2={50 + i * 12}
                stroke={v.tissueDark}
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.55"
              />
            ))}
          </g>

          {/* ---------- Right lobe (viewer right) ---------- */}
          <g>
            <path
              d={lobePath}
              fill={`url(#${id('tissue')})`}
              stroke={v.tissueDark}
              strokeWidth="1.4"
              filter={`url(#${id('soft')})`}
            />
            <g clipPath={`url(#${id('clipR')})`}>
              {/* sheen */}
              <rect x="200" y="150" width="160" height="280" fill={`url(#${id('sheen')})`} />
              {/* bronchial tree */}
              {bronchi.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={v.bronchi}
                  strokeWidth={6 - i * 0.6}
                  strokeLinecap="round"
                  opacity="0.85"
                />
              ))}
              {/* necrotic damage overlay */}
              <rect
                x="200"
                y="150"
                width="160"
                height="280"
                filter={`url(#${id('damage')})`}
                opacity={v.damage * 0.85}
                style={{ transition: 'opacity 0.5s' }}
              />
              {/* smoke haze */}
              <rect
                x="200"
                y="150"
                width="160"
                height="280"
                filter={`url(#${id('smoke')})`}
                opacity={v.smoke * 0.6}
                style={{ transition: 'opacity 0.5s' }}
              />
            </g>
          </g>

          {/* ---------- Left lobe (mirrored) ---------- */}
          <g transform="translate(400,0) scale(-1,1)">
            <path
              d={lobePath}
              fill={`url(#${id('tissue')})`}
              stroke={v.tissueDark}
              strokeWidth="1.4"
              filter={`url(#${id('soft')})`}
            />
          </g>
          <g clipPath={`url(#${id('clipL')})`}>
            <g transform="translate(400,0) scale(-1,1)">
              <rect x="200" y="150" width="160" height="280" fill={`url(#${id('sheen')})`} />
              {bronchi.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke={v.bronchi}
                  strokeWidth={6 - i * 0.6}
                  strokeLinecap="round"
                  opacity="0.85"
                />
              ))}
              <rect
                x="200"
                y="150"
                width="160"
                height="280"
                filter={`url(#${id('damage')})`}
                opacity={v.damage * 0.85}
                style={{ transition: 'opacity 0.5s' }}
              />
              <rect
                x="200"
                y="150"
                width="160"
                height="280"
                filter={`url(#${id('smoke')})`}
                opacity={v.smoke * 0.6}
                style={{ transition: 'opacity 0.5s' }}
              />
            </g>
          </g>

          {/* central airway split highlight */}
          <path
            d="M200 150 C200 130 200 110 200 96"
            stroke={v.bronchi}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      </svg>
    </div>
  )
}
