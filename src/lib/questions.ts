export interface AnswerOption {
  label: string
  /** 0 = best for lungs, 1 = worst. Used to weight the score. */
  impact: number
}

export interface Question {
  id: string
  category: string
  prompt: string
  helper?: string
  options: AnswerOption[]
}

/**
 * Each question contributes equally. A chosen option's `impact` (0..1) is the
 * fraction of that question's points that is *lost*. Final score = 100 * (1 - avgImpact).
 */
export const QUESTIONS: Question[] = [
  {
    id: 'smoking',
    category: 'Lifestyle',
    prompt: 'How often do you smoke or vape?',
    helper: 'Include cigarettes, vapes, cigars and hookah.',
    options: [
      { label: 'Never', impact: 0 },
      { label: 'I quit a while ago', impact: 0.2 },
      { label: 'Occasionally / socially', impact: 0.55 },
      { label: 'Daily', impact: 0.85 },
      { label: 'Heavily, every day', impact: 1 },
    ],
  },
  {
    id: 'breathless',
    category: 'Symptoms',
    prompt: 'Do you get short of breath easily?',
    helper: 'Such as climbing stairs or walking briskly.',
    options: [
      { label: 'Never, I feel great', impact: 0 },
      { label: 'Only with hard exercise', impact: 0.3 },
      { label: 'Sometimes with light activity', impact: 0.65 },
      { label: 'Often, even at rest', impact: 1 },
    ],
  },
  {
    id: 'cough',
    category: 'Symptoms',
    prompt: 'How often do you have a persistent cough?',
    helper: 'A cough that lingers for weeks or recurs often.',
    options: [
      { label: 'Almost never', impact: 0 },
      { label: 'A few times a year', impact: 0.3 },
      { label: 'Most weeks', impact: 0.7 },
      { label: 'Daily, with mucus', impact: 1 },
    ],
  },
  {
    id: 'air',
    category: 'Environment',
    prompt: "What's the air quality where you live and work?",
    helper: 'Think pollution, dust, fumes or poor ventilation.',
    options: [
      { label: 'Clean — fresh air, low pollution', impact: 0 },
      { label: 'Average city air', impact: 0.4 },
      { label: 'Polluted or dusty often', impact: 0.7 },
      { label: 'Heavy fumes / industrial', impact: 1 },
    ],
  },
  {
    id: 'exercise',
    category: 'Fitness',
    prompt: 'How active are you each week?',
    helper: 'Cardio strengthens lung capacity.',
    options: [
      { label: '5+ days of exercise', impact: 0 },
      { label: '2-4 days', impact: 0.3 },
      { label: 'Once a week', impact: 0.6 },
      { label: 'Rarely or never', impact: 1 },
    ],
  },
  {
    id: 'history',
    category: 'Medical',
    prompt: 'Any history of lung or respiratory conditions?',
    helper: 'Asthma, bronchitis, COPD, frequent infections.',
    options: [
      { label: 'None at all', impact: 0 },
      { label: 'Mild / well managed', impact: 0.4 },
      { label: 'Recurring issues', impact: 0.75 },
      { label: 'Chronic / diagnosed condition', impact: 1 },
    ],
  },
]

export function scoreFromAnswers(answers: Record<string, number>): number {
  const impacts: number[] = []
  for (const q of QUESTIONS) {
    const idx = answers[q.id]
    if (idx === undefined) continue
    impacts.push(q.options[idx].impact)
  }
  if (impacts.length === 0) return 100
  const avg = impacts.reduce((a, b) => a + b, 0) / impacts.length
  return Math.round(100 * (1 - avg))
}

/** Live preview score that assumes unanswered questions are perfect. */
export function previewScore(answers: Record<string, number>): number {
  const impacts: number[] = QUESTIONS.map((q) => {
    const idx = answers[q.id]
    return idx === undefined ? 0 : q.options[idx].impact
  })
  const avg = impacts.reduce((a, b) => a + b, 0) / impacts.length
  return Math.round(100 * (1 - avg))
}
