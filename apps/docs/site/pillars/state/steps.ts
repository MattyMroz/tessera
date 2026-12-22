import { distance, type Linear } from '@mattymroz/tessera/theme/color-math'
import { paintsIn } from '../color-measure'
import type { PillarOverrides } from '../paint'

// ── Types ─────────────────────────────────────────────────────────────────────

export const STEPS = [
  { name: 'rest', title: 'Rest' },
  { name: 'hover', title: 'Hover' },
  { name: 'press', title: 'Press' },
] as const

export type StepName = (typeof STEPS)[number]['name']

export type Shares = Readonly<Record<StepName, number>>

export const FROZEN: Readonly<Record<StepName, PillarOverrides>> = {
  rest: {},
  hover: { '--_wash': 'var(--_ink)', '--_step': 'var(--_hover)' },
  press: { '--_wash': 'var(--_ink)', '--_step': 'var(--_press)' },
}

// ── Shares ────────────────────────────────────────────────────────────────────

export function readShares(): Shares {
  const style = getComputedStyle(document.documentElement)
  const shareOf = (name: StepName) => Number(style.getPropertyValue(`--ts-state-${name}`))
  return { rest: shareOf('rest'), hover: shareOf('hover'), press: shareOf('press') }
}

export function overridesOf(shares: Shares): PillarOverrides {
  return Object.fromEntries(STEPS.map(({ name }) => [`--ts-state-${name}`, shares[name].toFixed(3)]))
}

export function stretched({ rest, hover, press }: Shares, times: number): Shares {
  return { rest, hover: rest + (hover - rest) * times, press: rest + (press - rest) * times }
}

// ── Differences ───────────────────────────────────────────────────────────────

const POINTS = 100

export type StepReading = { readonly share: number; readonly step: number }

function between(front: Linear | undefined, ground: Linear | undefined): number {
  return front && ground ? distance(front, ground) * POINTS : 0
}

export function readSteps(host: HTMLElement): readonly StepReading[] {
  const style = getComputedStyle(host)
  const [ground, ...paints] = paintsIn(host, [
    ['var(--_surface)', 'var(--ts-color-background)'],
    ...STEPS.map(({ name }) => [`color-mix(in srgb, var(--ts-state-ink) calc(var(--ts-state-${name}) * 100%), transparent)`, 'var(--_surface)', 'var(--ts-color-background)']),
  ])
  return STEPS.map(({ name }, index) => ({
    share: Number(style.getPropertyValue(`--ts-state-${name}`)) * POINTS,
    step: between(paints[index], index === 0 ? ground : paints[index - 1]),
  }))
}
