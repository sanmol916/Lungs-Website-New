import { useState } from 'react'
import { STAGES, getStage, type HealthStage } from '../lib/health'
import LungScene from './LungScene'

interface HeroProps {
  onStart: () => void
}

export default function Hero({ onStart }: HeroProps) {
  // mid-point score of the currently previewed stage
  const [score, setScore] = useState(96)
  const stage = getStage(score)

  const oxygen = Math.round(80 + (score / 100) * 19) // 80-99
  const capacity = Math.round(score)

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 sm:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
        {/* ----- left: lungs + floating stats ----- */}
        <div className="relative">
          <LungScene score={score} uid="hero" />

          {/* oxygen */}
          <StatCard className="left-0 top-6 sm:top-12" label="Oxygen Level">
            <div className="text-3xl font-bold text-cyan-glow">{oxygen}%</div>
            <div className="text-xs font-medium text-emerald-400">
              {score >= 70 ? 'Optimal' : score >= 40 ? 'Reduced' : 'Low'}
            </div>
            <Spark />
          </StatCard>

          {/* capacity ring */}
          <StatCard className="bottom-28 left-0 sm:bottom-32" label="Lung Capacity">
            <Ring value={capacity} color={stage.accent} />
          </StatCard>

          {/* air quality */}
          <StatCard className="bottom-6 left-2" label="Air Quality">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: stage.accent, boxShadow: `0 0 10px ${stage.accent}` }}
              />
              {score >= 90
                ? 'Good'
                : score >= 70
                ? 'Moderate'
                : score >= 40
                ? 'Poor'
                : 'Hazardous'}
            </div>
          </StatCard>
        </div>

        {/* ----- right: copy + category cards ----- */}
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-gradient sm:text-5xl lg:text-6xl">
            How Healthy
            <br />
            Are Your Lungs?
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-400">
            Your choices define your lung health. Take the assessment and know where
            you stand — hover a level to preview it.
          </p>

          <div className="mt-7 space-y-2.5">
            {STAGES.map((st) => (
              <CategoryRow
                key={st.id}
                stage={st}
                active={stage.id === st.id}
                onHover={() => setScore(Math.round((st.min + st.max) / 2))}
              />
            ))}
          </div>

          <button
            onClick={onStart}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-ink-900 shadow-[0_0_28px_-6px_rgba(34,211,238,0.8)] transition hover:scale-[1.02]"
          >
            Start Your Free Assessment
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  )
}

/* ---------- pieces ---------- */

function StatCard({
  children,
  label,
  className = '',
}: {
  children: React.ReactNode
  label: string
  className?: string
}) {
  return (
    <div
      className={`glass card-glow absolute z-20 hidden rounded-2xl px-4 py-3 sm:block ${className}`}
    >
      <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
        {label}
      </div>
      {children}
    </div>
  )
}

function Spark() {
  return (
    <svg width="86" height="22" viewBox="0 0 86 22" className="mt-1.5" aria-hidden>
      <path
        d="M0 16 L12 12 L22 18 L34 6 L46 14 L58 4 L70 12 L86 8"
        fill="none"
        stroke="#34d399"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Ring({ value, color }: { value: number; color: string }) {
  const r = 26
  const c = 2 * Math.PI * r
  const off = c - (value / 100) * c
  return (
    <div className="relative grid h-[68px] w-[68px] place-items-center">
      <svg width="68" height="68" className="-rotate-90" aria-hidden>
        <circle cx="34" cy="34" r={r} fill="none" stroke="#1e2738" strokeWidth="6" />
        <circle
          cx="34"
          cy="34"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.6s' }}
        />
      </svg>
      <span className="absolute text-base font-bold">{value}%</span>
    </div>
  )
}

function CategoryRow({
  stage,
  active,
  onHover,
}: {
  stage: HealthStage
  active: boolean
  onHover: () => void
}) {
  return (
    <button
      onMouseEnter={onHover}
      onFocus={onHover}
      className={`group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 ${
        active
          ? 'border-transparent'
          : 'border-white/5 hover:border-white/10'
      }`}
      style={
        active
          ? {
              borderColor: stage.accent,
              background: stage.accentSoft,
              boxShadow: `0 0 24px -8px ${stage.accent}`,
            }
          : { background: 'rgba(255,255,255,0.02)' }
      }
    >
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
        style={{ background: stage.accentSoft, color: stage.accent }}
      >
        <MiniLung />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-white">{stage.title}</span>
        <span className="block truncate text-xs text-slate-400">{stage.blurb}</span>
      </span>
      <span className="text-right">
        <span className="block text-sm font-bold" style={{ color: stage.scoreText }}>
          {stage.range}
        </span>
        <span className="block text-[10px] uppercase tracking-wide text-slate-500">
          Health Score
        </span>
      </span>
      <span
        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs"
        style={{
          background: active ? stage.accent : 'rgba(255,255,255,0.05)',
          color: active ? '#05070d' : '#94a3b8',
        }}
      >
        {active ? '✓' : '›'}
      </span>
    </button>
  )
}

function MiniLung() {
  return (
    <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 6v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M16 9c-1.4-2.1-4.8-3-6.8-1.4C7 9.2 7.6 14 8.6 19c.7 3.6 4.6 3.5 5.1-.5.4-3 .3-7 .3-9.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 9c1.4-2.1 4.8-3 6.8-1.4C25 9.2 24.4 14 23.4 19c-.7 3.6-4.6 3.5-5.1-.5-.4-3-.3-7-.3-9.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
