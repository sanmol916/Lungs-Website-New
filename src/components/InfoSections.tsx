interface InfoSectionsProps {
  onStart: () => void
}

const STEPS = [
  {
    n: '01',
    t: 'Answer 6 quick questions',
    d: 'About your habits, symptoms and environment — takes under a minute.',
  },
  {
    n: '02',
    t: 'Watch your lungs respond',
    d: 'A live 3D model shifts color and condition with every answer you give.',
  },
  {
    n: '03',
    t: 'Get your health score',
    d: 'See where you land from Excellent to High Risk, with tailored tips.',
  },
]

const SYMPTOMS = [
  { icon: '🌬️', t: 'Shortness of breath', d: 'Feeling winded during everyday activity.' },
  { icon: '😷', t: 'Persistent cough', d: 'A cough that lingers for weeks or brings up mucus.' },
  { icon: '🔥', t: 'Chest tightness', d: 'Pressure or discomfort when breathing deeply.' },
  { icon: '😴', t: 'Low energy', d: 'Fatigue from reduced oxygen reaching your body.' },
  { icon: '🎵', t: 'Wheezing', d: 'A whistling sound when you breathe in or out.' },
  { icon: '🤒', t: 'Frequent infections', d: 'Catching chest colds or bronchitis often.' },
]

export default function InfoSections({ onStart }: InfoSectionsProps) {
  return (
    <>
      {/* About / how it works */}
      <section id="about" className="relative border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead
            kicker="How It Works"
            title="Understand your lungs in three steps"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="glass card-glow rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <div className="font-display text-3xl font-extrabold text-cyan-glow/70">
                  {s.n}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Symptoms */}
      <section id="symptoms" className="relative border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead
            kicker="Warning Signs"
            title="Symptoms worth paying attention to"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SYMPTOMS.map((s) => (
              <div
                key={s.t}
                className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition hover:border-cyan-glow/30"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-glow/10 text-xl">
                  {s.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{s.t}</h3>
                  <p className="mt-1 text-sm text-slate-400">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Test / CTA */}
      <section id="test" className="relative border-t border-white/5 py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <div className="glass card-glow relative overflow-hidden rounded-3xl px-6 py-14 sm:px-12">
            <div
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{
                background:
                  'radial-gradient(600px 240px at 50% 0%, rgba(34,211,238,0.18), transparent 70%)',
              }}
            />
            <h2 className="relative font-display text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
              Ready to check your lung health?
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-slate-400">
              It is free, private, and takes less than a minute. No sign-up needed.
            </p>
            <button
              onClick={onStart}
              className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-8 py-3.5 text-sm font-semibold text-ink-900 shadow-[0_0_30px_-6px_rgba(34,211,238,0.8)] transition hover:scale-[1.03]"
            >
              Start Assessment →
            </button>
          </div>
        </div>
      </section>

      {/* Contact / footer */}
      <footer id="contact" className="border-t border-white/5 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row">
          <div className="text-center md:text-left">
            <div className="font-display text-lg font-extrabold tracking-tight">
              LUNG<span className="text-cyan-glow">CARE</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Breathe better, live better.
            </p>
          </div>
          <p className="max-w-md text-center text-xs leading-relaxed text-slate-500 md:text-right">
            LungCare is an educational tool and does not provide medical advice,
            diagnosis or treatment. Always consult a qualified health provider.
          </p>
        </div>
        <p className="mt-8 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} LungCare. Built for awareness.
        </p>
      </footer>
    </>
  )
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-glow">
        {kicker}
      </span>
      <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
