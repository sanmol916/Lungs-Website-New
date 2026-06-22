import { useMemo } from 'react'
import { getLungVisual } from '../lib/health'

interface LungsProps {
  /** target health score 0-100 */
  score: number
  /** unique id so multiple instances don't share <defs> */
  uid?: string
  className?: string
  breathing?: boolean
}

/**
 * Anatomically-detailed, fully controllable lungs illustration.
 *
 * Performance: every dynamic value (tissue color, airway tone, vascular
 * color, necrotic damage, smoke haze, saturation, brightness, glow) is exposed
 * as a registered CSS custom property on the wrapper. The browser interpolates
 * those properties on the compositor, so the expensive feTurbulence filters are
 * rasterized only once per state change instead of 60x per second.
 */
export default function Lungs({
  score,
  uid = 'lung',
  className = '',
  breathing = true,
}: LungsProps) {
  const v = getLungVisual(score)
  const id = (s: string) => `${uid}-${s}`

  // CSS variables that drive the whole illustration (animated via .lung-stage)
  const vars = {
    '--lg-tissue-light': v.tissueLight,
    '--lg-tissue-mid': v.tissueMid,
    '--lg-tissue-dark': v.tissueDark,
    '--lg-bronchi': v.bronchi,
    '--lg-vein': v.vein,
    '--lg-glow': v.glow,
    '--lg-damage': v.damage,
    '--lg-smoke': v.smoke,
    '--lg-sat': v.saturation,
    '--lg-bright': v.brightness,
    '--lg-vitality': v.vitality,
  } as React.CSSProperties

  // Right-side (viewer-right) lobe outline, mirrored for the left.
  const lobePath =
    'M212 166 C224 148 252 142 277 154 C308 168 327 207 334 258 ' +
    'C340 305 335 351 312 388 C295 414 259 420 239 405 ' +
    'C224 394 218 362 216 320 C214 279 208 231 206 201 ' +
    'C205 183 207 173 212 166 Z'

  // bronchial tree (thick airways)
  const bronchi = useMemo(
    () => [
      'M210 174 C218 198 233 215 249 235',
      'M249 235 C263 251 271 276 275 301',
      'M249 235 C237 255 231 282 231 309',
      'M275 301 C283 313 297 319 309 321',
      'M231 309 C225 331 227 357 237 379',
      'M210 174 C204 205 202 245 203 286',
    ],
    [],
  )

  // fine surface vasculature
  const veins = useMemo(
    () => [
      'M250 236 C266 248 277 268 281 290 C284 309 281 330 273 348',
      'M281 290 C293 294 305 298 315 306',
      'M281 290 C287 274 301 264 316 261',
      'M250 236 C238 254 232 279 234 303 C236 325 245 347 257 365',
      'M234 303 C224 307 214 314 206 322',
      'M273 348 C279 360 289 368 301 372',
      'M257 365 C251 377 249 391 253 403',
      'M281 290 C296 300 300 318 298 334',
      'M234 303 C222 320 220 340 226 358',
    ],
    [],
  )

  const details = (clip: string) => (
    <g clipPath={`url(#${clip})`}>
      {/* base subsurface sheen */}
      <rect x="195" y="148" width="170" height="288" fill={`url(#${id('sheen')})`} />

      {/* surface vasculature */}
      <g style={{ stroke: 'var(--lg-vein)' }} fill="none" opacity={0.5}>
        {veins.map((d, i) => (
          <path
            key={i}
            d={d}
            strokeWidth={i < 4 ? 1.5 : 1}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* bronchial tree */}
      <g style={{ stroke: 'var(--lg-bronchi)' }} fill="none" opacity={0.9}>
        {bronchi.map((d, i) => (
          <path key={i} d={d} strokeWidth={6.5 - i * 0.65} strokeLinecap="round" />
        ))}
      </g>

      {/* oblique fissure */}
      <path
        d="M233 186 C257 224 283 281 301 346"
        fill="none"
        style={{ stroke: 'var(--lg-tissue-dark)' }}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity={0.35}
        filter={`url(#${id('soft')})`}
      />

      {/* ambient occlusion — darkened edges for depth */}
      <rect
        x="195"
        y="148"
        width="170"
        height="288"
        fill={`url(#${id('ao')})`}
        style={{ mixBlendMode: 'multiply' }}
      />

      {/* glossy pleural highlight */}
      <ellipse
        cx="252"
        cy="206"
        rx="40"
        ry="20"
        fill={`url(#${id('gloss')})`}
        transform="rotate(-24 252 206)"
      />

      {/* necrotic damage */}
      <rect
        x="195"
        y="148"
        width="170"
        height="288"
        filter={`url(#${id('damage')})`}
        style={{ opacity: 'calc(var(--lg-damage) * 0.9)' }}
      />

      {/* drifting smoke haze */}
      <g
        className={breathing ? 'animate-smokeDrift' : ''}
        style={{ opacity: 'calc(var(--lg-smoke) * 0.62)' }}
      >
        <rect
          x="180"
          y="138"
          width="200"
          height="320"
          filter={`url(#${id('smoke')})`}
        />
      </g>
    </g>
  )

  return (
    <div className={`lung-stage ${className}`} style={vars}>
      <svg
        viewBox="0 0 400 470"
        width="100%"
        height="100%"
        role="img"
        aria-label="Lung health visualization"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* tissue body gradient (light -> mid -> dark) */}
          <radialGradient id={id('tissue')} cx="42%" cy="28%" r="82%">
            <stop offset="0%" style={{ stopColor: 'var(--lg-tissue-light)' }} />
            <stop offset="45%" style={{ stopColor: 'var(--lg-tissue-mid)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--lg-tissue-dark)' }} />
          </radialGradient>

          {/* airway gradient */}
          <linearGradient id={id('air')} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--lg-bronchi)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--lg-tissue-dark)' }} />
          </linearGradient>

          {/* surface sheen */}
          <radialGradient id={id('sheen')} cx="40%" cy="20%" r="58%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {/* glossy specular */}
          <radialGradient id={id('gloss')} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {/* ambient occlusion (edge darkening) */}
          <radialGradient id={id('ao')} cx="46%" cy="34%" r="68%">
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#1a0a10" stopOpacity="0.55" />
          </radialGradient>

          {/* soft edge */}
          <filter id={id('soft')} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.7" />
          </filter>

          {/* outer glow */}
          <filter id={id('glow')} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="11" />
          </filter>

          {/* necrotic / damage noise (rasterized once) */}
          <filter id={id('damage')}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.05 0.07"
              numOctaves={3}
              seed={7}
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.07  0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 1.4 -0.5"
            />
          </filter>

          {/* smoke haze (rasterized once) */}
          <filter id={id('smoke')}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.018"
              numOctaves={4}
              seed={11}
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0.6  0 0 0 0 0.6  0 0 0 0 0.66  0 0 0 0.9 -0.2"
            />
          </filter>

          <clipPath id={id('clipR')}>
            <path d={lobePath} />
          </clipPath>
          <clipPath id={id('clipL')}>
            <path d={lobePath} transform="translate(400,0) scale(-1,1)" />
          </clipPath>
        </defs>

        {/* ambient halo behind organ */}
        <ellipse
          cx="200"
          cy="252"
          rx="148"
          ry="180"
          style={{
            fill: 'var(--lg-glow)',
            opacity: 'calc(0.08 + var(--lg-vitality) * 0.16)',
          }}
          filter={`url(#${id('glow')})`}
        />

        <g
          className={breathing ? 'animate-breathe' : ''}
          style={{ transformOrigin: '200px 252px' }}
        >
          {/* ---------- Trachea ---------- */}
          <g>
            <rect x="189" y="36" width="22" height="122" rx="11" fill={`url(#${id('air')})`} />
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={i}
                x1="191.5"
                x2="208.5"
                y1={48 + i * 12.5}
                y2={48 + i * 12.5}
                style={{ stroke: 'var(--lg-tissue-dark)' }}
                strokeWidth="2.3"
                strokeLinecap="round"
                opacity="0.5"
              />
            ))}
          </g>

          {/* ---------- Right lobe (viewer right) ---------- */}
          <path
            d={lobePath}
            fill={`url(#${id('tissue')})`}
            style={{ stroke: 'var(--lg-tissue-dark)' }}
            strokeWidth="1.5"
            filter={`url(#${id('soft')})`}
          />
          {details(id('clipR'))}

          {/* ---------- Left lobe (mirrored) ---------- */}
          <g transform="translate(400,0) scale(-1,1)">
            <path
              d={lobePath}
              fill={`url(#${id('tissue')})`}
              style={{ stroke: 'var(--lg-tissue-dark)' }}
              strokeWidth="1.5"
              filter={`url(#${id('soft')})`}
            />
          </g>
          <g transform="translate(400,0) scale(-1,1)">{details(id('clipL'))}</g>

          {/* central airway split */}
          <path
            d="M200 150 C200 130 200 110 200 94"
            style={{ stroke: 'var(--lg-bronchi)' }}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      </svg>
    </div>
  )
}
