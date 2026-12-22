import { THEME_CONFIG, type Choices } from '@mattymroz/tessera/theme/theme'
import { cornerOf, pixelsOf, type Corner } from '../shape/corners'

// ── Constants ─────────────────────────────────────────────────────────────────

export const SIZES = THEME_CONFIG.axes.size

export type Size = Choices['size']

export const SIZE_TITLES: Readonly<Record<Size, string>> = { xs: 'xs', sm: 'sm', md: 'md', lg: 'lg', xl: 'xl' }

const ICON_GRID = 24
const HALF_A_STEP = 0.26

// ── Reading ───────────────────────────────────────────────────────────────────

export type Anatomy = {
  readonly button: Corner
  readonly icon: Corner
  readonly label: Corner
  readonly text: number
  readonly line: number
  readonly pad: number
}

export function anatomyOf(button: Element, host: Element): Anatomy | undefined {
  const icon = button.querySelector('svg')
  const label = button.querySelector('[data-slot="label"]')
  if (!icon || !label) return undefined
  const drawn = cornerOf(icon, host)
  return {
    button: cornerOf(button, host),
    icon: drawn,
    label: cornerOf(label, host),
    text: pixelsOf(label, 'font-size'),
    line: (pixelsOf(icon, 'stroke-width') * drawn.width) / drawn.zoom / ICON_GRID,
    pad: pixelsOf(label, 'padding-top'),
  }
}

export function fits(sum: number, measured: number): boolean {
  return Math.abs(sum - measured) < HALF_A_STEP
}
