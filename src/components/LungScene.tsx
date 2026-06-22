import { getLungVisual } from '../lib/health'
import Lungs from './Lungs'

interface LungSceneProps {
  score: number
  uid?: string
  compact?: boolean
}

/**
 * The holographic stage: lungs floating above a glowing platform with
 * scan rings, an orbiting particle field and a subtle data grid.
 */
export default function LungScene({ score, uid = 'scene', compact = false }: LungSceneProps) {
  const v = getLungVisual(score)
  const glow = v.glow

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[520px] items-center justify-center">
      {/* radial backdrop */}
      <div
        className="absolute inset-0 grid-fade"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${glow}22, transparent 62%)`,
          transition: 'background 0.6s',
        }}
      />

      {/* faint tech grid */}
      <div
        className="absolute inset-0 grid-fade opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(120,170,220,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(120,170,220,0.25) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* rotating scan rings */}
      <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2">
        <div
          className="absolute inset-0 animate-spinSlow rounded-full border"
          style={{ borderColor: `${glow}33`, transition: 'border-color 0.6s' }}
        />
        <div
          className="absolute inset-[9%] animate-spinReverse rounded-full border border-dashed"
          style={{ borderColor: `${glow}26` }}
        />
        <div
          className="absolute inset-[20%] animate-spinSlow rounded-full border"
          style={{ borderColor: `${glow}1f` }}
        />
      </div>

      {/* orbiting particles */}
      {!compact && (
        <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 animate-spinSlow">
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2
            const r = 46 + (i % 3) * 3
            return (
              <span
                key={i}
                className="absolute h-1 w-1 rounded-full"
                style={{
                  left: `${50 + Math.cos(a) * r}%`,
                  top: `${50 + Math.sin(a) * r}%`,
                  background: glow,
                  boxShadow: `0 0 8px ${glow}`,
                  opacity: 0.5 + (i % 4) * 0.12,
                  transition: 'background 0.6s, box-shadow 0.6s',
                }}
              />
            )
          })}
        </div>
      )}

      {/* the organ */}
      <div className="animate-float relative z-10 w-[74%]">
        <Lungs score={score} uid={uid} />
      </div>

      {/* glowing base platform */}
      <div className="pointer-events-none absolute bottom-[6%] left-1/2 -translate-x-1/2">
        <div
          className="h-3 w-44 rounded-[100%] blur-[2px]"
          style={{
            background: `radial-gradient(circle, ${glow}, transparent 70%)`,
            transition: 'background 0.6s',
          }}
        />
        <div
          className="mx-auto -mt-1 h-24 w-24 rounded-full opacity-70 blur-2xl"
          style={{ background: glow, transition: 'background 0.6s' }}
        />
      </div>
    </div>
  )
}
