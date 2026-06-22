# LungCare — How Healthy Are Your Lungs?

An interactive lung-health assessment web app with a futuristic, dark UI. Answer a
short set of questions and watch a realistic 3D-style lung visualization morph its
**color and condition** in real time — from healthy pink to smoke-damaged — then get
a scored result from *Excellent Condition* to *High Risk*.

![LungCare](https://img.shields.io/badge/built%20with-React%20%2B%20Vite-22d3ee)

## Features

- **Live, color-changing lungs** — a hand-built anatomical SVG whose tissue color,
  airways, necrotic damage, smoke haze, saturation and glow are all interpolated
  smoothly from a 0–100 health score.
- **3D sliding question flow** — each question card transitions with a perspective
  rotate + slide animation (Framer Motion), while the lungs update as you answer.
- **Holographic stage** — rotating scan rings, orbiting particles, glowing platform
  and a data grid behind the organ.
- **Scored results** — animated count-up, health category, and tailored tips.
- Fully responsive, accessible, and zero external image assets.

## Health categories

| Score | Category | Lung appearance |
|------|----------|-----------------|
| 90–100% | Excellent Condition | Vibrant healthy pink, green glow |
| 70–89% | Occasional Smoking | Warm pink/yellow |
| 40–69% | Frequent Smoking | Orange/brown, mild damage |
| 20–39% | Heavy Smoker | Dark red/brown, visible damage |
| 0–19% | High Risk | Blackened, heavy smoke haze |

## Tech stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Framer Motion 11

## Local development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `main` triggers a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds the app and deploys it to **GitHub
Pages**. Enable Pages under *Settings → Pages → Source: GitHub Actions* the first
time. The Vite `base` is set to `./` so the build works on any static host
(GitHub Pages, Netlify, Vercel, S3, etc.).

## Disclaimer

LungCare is an educational awareness tool. It does not provide medical advice,
diagnosis or treatment. Always consult a qualified healthcare professional.
