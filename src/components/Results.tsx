import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getStage } from '../lib/health'
import LungScene from './LungScene'

interface ResultsProps {
  score: number
  onRetake: () => void
  onHome: () => void
}

const TIPS: Record<string, string[]> = {
  excellent: [
    'Keep up your smoke-free, active lifestyle.',
    'Maintain good indoor air quality and ventilation.',
    'Continue regular cardio to preserve capacity.',
  ],
  occasional: [
    'Cut back further — even occasional smoke adds up.',
    'Add 2-3 cardio sessions each week.',
    'Watch for early symptoms like a lingering cough.',
  ],
  frequent: [
    'Consider a structured plan to quit smoking.',
    'Reduce exposure to polluted or dusty air.',
    'Speak to a doctor about a lung function check.',
  ],
  heavy: [
    'Quitting now can still reverse meaningful damage.',
    'Book a medical screening for your lungs soon.',
    'Avoid secondhand smoke and heavy pollution.',
  ],
  highrisk: [
    'Please consult a healthcare professional promptly.',
    'A cessation program can dramatically lower risk.',
    'Get a full respiratory evaluation as soon as you can.',
  ],
}

export default function Results({ score, onRetake, onHome }: ResultsProps) {
  const stage = getStage(score)
  const [shown, setShown] = useState(0)

  // count up the score
  useEffect(() => {
    let raf = 0
    const startT = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - startT) / 1200)
      const eased = 1 - Math.pow(1 - t, 3)
      setShown(Math.round(score * eased))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [score])

  return (
    <section className="app-bg relative flex min-h-screen items-center px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* lungs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <LungScene score={score} uid="result" />
        </motion.div>

        {/* report */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            Your Lung Health Score
          </div>

          <div className="mt-2 flex items-end gap-3">
            <span
              className="font-display text-7xl font-extrabold leading-none"
              style={{ color: stage.accent }}
            >
              {shown}
            </span>
            <span className="mb-2 text-2xl font-semibold text-slate-500">/100</span>
          </div>

          <div
            className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold"
            style={{ background: stage.accentSoft, color: stage.accent }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: stage.accent, boxShadow: `0 0 8px ${stage.accent}` }}
            />
            {stage.title}
          </div>

          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-300">
            {stage.blurb}. This is an informational estimate based on your answers —
            it is not a medical diagnosis.
          </p>

          {/* recommendations */}
          <div className="mt-6 space-y-2.5">
            {TIPS[stage.id].map((tip, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.12 }}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
              >
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px]"
                  style={{ background: stage.accentSoft, color: stage.accent }}
                >
                  ✓
                </span>
                <span className="text-sm text-slate-300">{tip}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={onRetake}
              className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-3 text-sm font-semibold text-ink-900 transition hover:scale-[1.03]"
            >
              ↻ Retake Assessment
            </button>
            <button
              onClick={onHome}
              className="rounded-full border border-white/12 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:text-white"
            >
              Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
