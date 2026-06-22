import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { QUESTIONS, previewScore, scoreFromAnswers } from '../lib/questions'
import { getStage } from '../lib/health'
import LungScene from './LungScene'

interface AssessmentProps {
  onComplete: (score: number, answers: Record<string, number>) => void
  onExit: () => void
}

export default function Assessment({ onComplete, onExit }: AssessmentProps) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const q = QUESTIONS[index]
  const live = previewScore(answers)
  const stage = getStage(live)
  const selected = answers[q.id]
  const isLast = index === QUESTIONS.length - 1
  const progress = ((index + (selected !== undefined ? 1 : 0)) / QUESTIONS.length) * 100

  function choose(optIdx: number) {
    setAnswers((a) => ({ ...a, [q.id]: optIdx }))
  }

  function go(next: number) {
    if (next < 0 || next >= QUESTIONS.length) return
    setDir(next > index ? 1 : -1)
    setIndex(next)
  }

  function finish() {
    onComplete(scoreFromAnswers(answers), answers)
  }

  const variants = {
    enter: (d: number) => ({
      rotateY: d > 0 ? 45 : -45,
      x: d > 0 ? 220 : -220,
      opacity: 0,
      scale: 0.9,
    }),
    center: { rotateY: 0, x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({
      rotateY: d > 0 ? -45 : 45,
      x: d > 0 ? -220 : 220,
      opacity: 0,
      scale: 0.9,
    }),
  }

  return (
    <section className="app-bg relative min-h-screen overflow-hidden px-5 py-8 sm:px-8">
      {/* top bar */}
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <button
          onClick={onExit}
          className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-white/25 hover:text-white"
        >
          ← Exit
        </button>
        <div className="font-display text-sm font-bold tracking-tight">
          LUNG<span className="text-cyan-glow">CARE</span> Assessment
        </div>
        <div className="text-sm font-medium text-slate-400">
          {index + 1}/{QUESTIONS.length}
        </div>
      </div>

      {/* progress */}
      <div className="mx-auto mt-5 h-1.5 w-full max-w-6xl overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, #22d3ee, ${stage.accent})` }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>

      <div className="mx-auto mt-6 grid max-w-6xl items-center gap-8 lg:grid-cols-2">
        {/* live lungs */}
        <div className="order-2 lg:order-1">
          <LungScene score={live} uid="assess" />
          <div className="mx-auto mt-1 max-w-sm text-center">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Live Lung Preview
            </div>
            <div
              className="mt-1 text-lg font-bold transition-colors"
              style={{ color: stage.accent }}
            >
              {stage.title} · {live}%
            </div>
          </div>
        </div>

        {/* question card with 3D slide */}
        <div
          className="order-1 lg:order-2"
          style={{ perspective: '1400px' }}
        >
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={q.id}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              className="glass card-glow rounded-3xl p-6 sm:p-8"
            >
              <span className="inline-block rounded-full bg-cyan-glow/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-glow">
                {q.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                {q.prompt}
              </h2>
              {q.helper && (
                <p className="mt-2 text-sm text-slate-400">{q.helper}</p>
              )}

              <div className="mt-6 space-y-3">
                {q.options.map((opt, i) => {
                  const active = selected === i
                  return (
                    <button
                      key={opt.label}
                      onClick={() => choose(i)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200 ${
                        active
                          ? 'text-white'
                          : 'border-white/8 bg-white/[0.02] text-slate-200 hover:border-white/20 hover:bg-white/[0.05]'
                      }`}
                      style={
                        active
                          ? {
                              borderColor: stage.accent,
                              background: stage.accentSoft,
                              boxShadow: `0 0 22px -8px ${stage.accent}`,
                            }
                          : undefined
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="grid h-6 w-6 place-items-center rounded-full border text-[11px]"
                          style={{
                            borderColor: active ? stage.accent : 'rgba(255,255,255,0.2)',
                            background: active ? stage.accent : 'transparent',
                            color: active ? '#05070d' : '#94a3b8',
                          }}
                        >
                          {active ? '✓' : String.fromCharCode(65 + i)}
                        </span>
                        {opt.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-7 flex items-center justify-between">
                <button
                  onClick={() => go(index - 1)}
                  disabled={index === 0}
                  className="rounded-full px-4 py-2 text-sm text-slate-400 transition enabled:hover:text-white disabled:opacity-30"
                >
                  ← Back
                </button>

                {isLast ? (
                  <button
                    onClick={finish}
                    disabled={selected === undefined}
                    className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-2.5 text-sm font-semibold text-ink-900 transition enabled:hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    See My Results →
                  </button>
                ) : (
                  <button
                    onClick={() => go(index + 1)}
                    disabled={selected === undefined}
                    className="rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-6 py-2.5 text-sm font-semibold text-ink-900 transition enabled:hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next →
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* step dots */}
          <div className="mt-5 flex justify-center gap-2">
            {QUESTIONS.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Question ${i + 1}`}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === index ? 26 : 8,
                  background: i === index ? stage.accent : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
