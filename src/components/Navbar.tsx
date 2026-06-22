interface NavbarProps {
  onStart: () => void
}

const LINKS = ['Home', 'About', 'Symptoms', 'Test', 'Contact']

export default function Navbar({ onStart }: NavbarProps) {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        {/* logo */}
        <a href="#home" className="flex items-center gap-3">
          <span className="text-cyan-glow">
            <LungMark />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-extrabold tracking-tight">
              LUNG<span className="text-cyan-glow">CARE</span>
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.25em] text-slate-400">
              Breathe Better, Live Better
            </span>
          </span>
        </a>

        {/* links */}
        <ul className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          {LINKS.map((l, i) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className={`relative transition hover:text-white ${
                  i === 0 ? 'text-white' : ''
                }`}
              >
                {l}
                {i === 0 && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-cyan-glow" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={onStart}
          className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-2.5 text-sm font-semibold text-ink-900 shadow-[0_0_24px_-4px_rgba(34,211,238,0.7)] transition hover:shadow-[0_0_30px_-2px_rgba(34,211,238,0.9)]"
        >
          Start Assessment
          <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-900/20 transition group-hover:translate-x-0.5">
            →
          </span>
        </button>
      </nav>
    </header>
  )
}

function LungMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path d="M16 5v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M16 9c-1.5-2.4-5.2-3.4-7.4-1.6C6 9.6 6.6 15 7.7 20.4c.8 3.9 5 3.8 5.6-.6.5-3.4.4-7.9.4-10.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 9c1.5-2.4 5.2-3.4 7.4-1.6C26 9.6 25.4 15 24.3 20.4c-.8 3.9-5 3.8-5.6-.6-.5-3.4-.4-7.9-.4-10.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  )
}
