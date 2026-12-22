import { THEME_CONFIG, type Choices } from '@mattymroz/tessera/theme/theme'
import type { Hue } from '../blueprint'

export type Density = Choices['density']

export const DENSITIES = THEME_CONFIG.axes.density

export const DENSITY_TITLES: Readonly<Record<Density, string>> = {
  compact: 'Compact',
  snug: 'Snug',
  default: 'Default',
  relaxed: 'Relaxed',
  spacious: 'Spacious',
}

export type Distance = 'inset' | 'group' | 'card-small' | 'card'

export const DISTANCE_HUES: Readonly<Record<Distance, Hue>> = { inset: 'gap', group: 'inner', 'card-small': 'outer', card: 'size' }
