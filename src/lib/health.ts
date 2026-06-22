export type StageId =
  | 'excellent'
  | 'occasional'
  | 'frequent'
  | 'heavy'
  | 'highrisk'

export interface HealthStage {
  id: StageId
  index: number
  title: string
  range: string
  min: number
  max: number
  blurb: string
  accent: string // primary accent color
  accentSoft: string // translucent for backgrounds
  scoreText: string
}

export const STAGES: HealthStage[] = [
  {
    id: 'excellent',
    index: 1,
    title: 'Excellent Condition',
    range: '90-100%',
    min: 90,
    max: 100,
    blurb: 'Clean lungs, strong and healthy',
    accent: '#34d399',
    accentSoft: 'rgba(52, 211, 153, 0.16)',
    scoreText: '#34d399',
  },
  {
    id: 'occasional',
    index: 2,
    title: 'Occasional Smoking',
    range: '70-89%',
    min: 70,
    max: 89,
    blurb: 'Mild impact, still in control',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.16)',
    scoreText: '#fbbf24',
  },
  {
    id: 'frequent',
    index: 3,
    title: 'Frequent Smoking',
    range: '40-69%',
    min: 40,
    max: 69,
    blurb: 'Moderate damage, needs attention',
    accent: '#fb923c',
    accentSoft: 'rgba(251, 146, 60, 0.16)',
    scoreText: '#fb923c',
  },
  {
    id: 'heavy',
    index: 4,
    title: 'Heavy Smoker',
    range: '20-39%',
    min: 20,
    max: 39,
    blurb: 'Severe damage, high risk',
    accent: '#f87171',
    accentSoft: 'rgba(248, 113, 113, 0.16)',
    scoreText: '#f87171',
  },
  {
    id: 'highrisk',
    index: 5,
    title: 'High Risk',
    range: '0-19%',
    min: 0,
    max: 19,
    blurb: 'Critical condition, urgent care needed',
    accent: '#ef4444',
    accentSoft: 'rgba(239, 68, 68, 0.18)',
    scoreText: '#ef4444',
  },
]

export function getStage(score: number): HealthStage {
  const s = clamp(score, 0, 100)
  return STAGES.find((st) => s >= st.min && s <= st.max) ?? STAGES[STAGES.length - 1]
}

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n))
}

/* ---------- color helpers ---------- */

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const v = parseInt(h, 16)
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255]
}

function rgbToHex(r: number, g: number, b: number): string {
  const c = (n: number) => Math.round(clamp(n, 0, 255)).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function lerpColor(a: string, b: string, t: number): string {
  const [ar, ag, ab] = hexToRgb(a)
  const [br, bg, bb] = hexToRgb(b)
  return rgbToHex(lerp(ar, br, t), lerp(ag, bg, t), lerp(ab, bb, t))
}

/**
 * Visual parameters that drive the lung rendering, smoothly interpolated
 * across the full 0-100 health range so the organ morphs as answers change.
 */
export interface LungVisual {
  tissueLight: string // highlight tone of tissue
  tissueMid: string // mid tone (between light and dark)
  tissueDark: string // shadow tone of tissue
  bronchi: string // airway / trachea color
  vein: string // surface vascular network color
  glow: string // ambient glow + platform color
  damage: number // 0..1 dark necrotic spotting
  smoke: number // 0..1 hazy smoke overlay
  saturation: number // css filter saturation
  brightness: number // css filter brightness
  vitality: number // 0..1 overall glow strength / breathing depth
}

// score stops from worst (0) -> best (100)
interface Stop {
  at: number
  tissueLight: string
  tissueDark: string
  bronchi: string
  glow: string
  damage: number
  smoke: number
  saturation: number
  brightness: number
}

const STOPS: Stop[] = [
  // High risk — blackened, necrotic
  {
    at: 0,
    tissueLight: '#5a4d52',
    tissueDark: '#211a20',
    bronchi: '#6b5b63',
    glow: '#ef4444',
    damage: 1,
    smoke: 0.85,
    saturation: 0.5,
    brightness: 0.62,
  },
  // Heavy smoker — dark red/brown
  {
    at: 25,
    tissueLight: '#a85a52',
    tissueDark: '#3f221f',
    bronchi: '#b07a6a',
    glow: '#f87171',
    damage: 0.66,
    smoke: 0.5,
    saturation: 0.72,
    brightness: 0.78,
  },
  // Frequent smoking — orange/brown
  {
    at: 55,
    tissueLight: '#e08a64',
    tissueDark: '#7a3b2c',
    bronchi: '#e0a07a',
    glow: '#fb923c',
    damage: 0.34,
    smoke: 0.22,
    saturation: 0.9,
    brightness: 0.9,
  },
  // Occasional — warm pink/yellow
  {
    at: 80,
    tissueLight: '#ff9d9d',
    tissueDark: '#c25563',
    bronchi: '#ffb38f',
    glow: '#fbbf24',
    damage: 0.12,
    smoke: 0.06,
    saturation: 1,
    brightness: 1,
  },
  // Excellent — vibrant healthy pink
  {
    at: 100,
    tissueLight: '#ffa7b6',
    tissueDark: '#df5168',
    bronchi: '#ffc1ce',
    glow: '#34d399',
    damage: 0,
    smoke: 0,
    saturation: 1.08,
    brightness: 1.06,
  },
]

export function getLungVisual(score: number): LungVisual {
  const s = clamp(score, 0, 100)
  let lo = STOPS[0]
  let hi = STOPS[STOPS.length - 1]
  for (let i = 0; i < STOPS.length - 1; i++) {
    if (s >= STOPS[i].at && s <= STOPS[i + 1].at) {
      lo = STOPS[i]
      hi = STOPS[i + 1]
      break
    }
  }
  const span = hi.at - lo.at || 1
  const t = (s - lo.at) / span

  const tissueLight = lerpColor(lo.tissueLight, hi.tissueLight, t)
  const tissueDark = lerpColor(lo.tissueDark, hi.tissueDark, t)
  const bronchi = lerpColor(lo.bronchi, hi.bronchi, t)

  return {
    tissueLight,
    tissueMid: lerpColor(tissueLight, tissueDark, 0.45),
    tissueDark,
    bronchi,
    vein: lerpColor(tissueDark, '#3d0f1c', 0.4),
    glow: lerpColor(lo.glow, hi.glow, t),
    damage: lerp(lo.damage, hi.damage, t),
    smoke: lerp(lo.smoke, hi.smoke, t),
    saturation: lerp(lo.saturation, hi.saturation, t),
    brightness: lerp(lo.brightness, hi.brightness, t),
    vitality: s / 100,
  }
}
