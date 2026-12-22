import type { PillarOverrides } from '../paint'

const PERCENT = 100

export const MOST = 3

export const BY_SIZE: PillarOverrides = { '--_ts-type-tracking-most': `${MOST / PERCENT}em` }

export function spacingAt(size: number, text: number): number {
  return MOST * (Math.exp(1 - size / text) - 1)
}

export function spacingOf(element: Element): number {
  const { fontSize, letterSpacing } = getComputedStyle(element)
  return ((Number.parseFloat(letterSpacing) || 0) / Number.parseFloat(fontSize)) * PERCENT
}

export function signed(value: number, digits: number): string {
  return new Intl.NumberFormat('en', { signDisplay: 'exceptZero', maximumFractionDigits: digits }).format(value).replace('-', '−')
}
