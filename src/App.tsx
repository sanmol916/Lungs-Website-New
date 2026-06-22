import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import InfoSections from './components/InfoSections'
import Assessment from './components/Assessment'
import Results from './components/Results'

type View = 'home' | 'assessment' | 'results'

export default function App() {
  const [view, setView] = useState<View>('home')
  const [score, setScore] = useState(0)

  function start() {
    setView('assessment')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  return (
    <div className="app-bg min-h-screen">
      <AnimatePresence mode="wait">
        {view === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <Navbar onStart={start} />
            <Hero onStart={start} />
            <InfoSections onStart={start} />
          </motion.div>
        )}

        {view === 'assessment' && (
          <motion.div
            key="assessment"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            <Assessment
              onComplete={(s) => {
                setScore(s)
                setView('results')
                window.scrollTo({ top: 0, behavior: 'auto' })
              }}
              onExit={() => setView('home')}
            />
          </motion.div>
        )}

        {view === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Results
              score={score}
              onRetake={() => setView('assessment')}
              onHome={() => setView('home')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
